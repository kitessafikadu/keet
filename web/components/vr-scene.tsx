"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface XRSessionLike extends EventTarget {
  end: () => Promise<void>
}

interface NavigatorWithXR extends Navigator {
  xr?: {
    isSessionSupported: (mode: string) => Promise<boolean>
    requestSession: (mode: string, options?: Record<string, unknown>) => Promise<XRSessionLike>
  }
}

interface VRSceneProps {
  propertyName?: string
  onClose?: () => void
  isFullscreen?: boolean
}

export function VRScene({ propertyName = "Property Tour", onClose, isFullscreen = false }: VRSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isVRSupported, setIsVRSupported] = useState(false)
  const [vrSession, setVrSession] = useState<XRSessionLike | null>(null)
  const rotationRef = useRef({ x: 0, y: 0 })
  const mouseDownRef = useRef(false)
  const lastMouseRef = useRef({ x: 0, y: 0 })

  const glRef = useRef<WebGLRenderingContext | null>(null)

  useEffect(() => {
    // Check WebXR support
    const nav = navigator as NavigatorWithXR
    if (nav.xr) {
      nav.xr
        .isSessionSupported("immersive-vr")
        .then((supported: boolean) => {
          setIsVRSupported(supported)
        })
        .catch(() => setIsVRSupported(false))
    }

    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const gl = canvas.getContext("webgl") || canvas.getContext("webgl2")
    glRef.current = gl

    if (!gl) {
      console.error("WebGL not supported")
      return
    }

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Create a simple 360 panorama renderer using WebGL
    const vertexShaderSource = `
      attribute vec4 position;
      varying vec3 vDirection;
      uniform mat4 projectionMatrix;
      uniform mat4 viewMatrix;

      void main() {
        gl_Position = projectionMatrix * viewMatrix * position;
        vDirection = normalize(position.xyz);
      }
    `

    const fragmentShaderSource = `
      precision mediump float;
      varying vec3 vDirection;

      void main() {
        // Create a simple gradient room effect
        vec3 normalized = normalize(vDirection);
        
        // Create walls with subtle gradient
        vec3 color = vec3(0.95, 0.93, 0.91); // Light wall color
        
        // Add some variation based on direction
        if (normalized.y > 0.3) {
          color = mix(color, vec3(0.98, 0.97, 0.95), 0.3); // Ceiling
        } else if (normalized.y < -0.3) {
          color = mix(color, vec3(0.85, 0.83, 0.81), 0.4); // Floor
        }
        
        // Add subtle lighting
        float intensity = 0.8 + 0.2 * sin(normalized.x * 3.0) * cos(normalized.z * 3.0);
        color *= intensity;
        
        gl_FragColor = vec4(color, 1.0);
      }
    `

    // Compile shaders
    const createShader = (type: number, source: string) => {
      const shader = gl.createShader(type)
      if (!shader) throw new Error("Unable to create shader")
      gl.shaderSource(shader, source)
      gl.compileShader(shader)

      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader))
        gl.deleteShader(shader)
        throw new Error("Shader compilation failed")
      }
      return shader
    }

    const vertexShader = createShader(gl.VERTEX_SHADER, vertexShaderSource)
    const fragmentShader = createShader(gl.FRAGMENT_SHADER, fragmentShaderSource)

    // Create program
    const program = gl.createProgram()
    if (!program) throw new Error("Unable to create program")
    gl.attachShader(program, vertexShader)
    gl.attachShader(program, fragmentShader)
    gl.linkProgram(program)

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program))
      throw new Error("Program linking failed")
    }

    // Create a simple cube geometry for the room
    const positions = new Float32Array([
      -1,
      -1,
      -1,
      1,
      -1,
      -1,
      1,
      1,
      -1,
      -1,
      1,
      -1, // Back
      1,
      -1,
      -1,
      1,
      -1,
      1,
      1,
      1,
      1,
      1,
      1,
      -1, // Right
      1,
      -1,
      1,
      -1,
      -1,
      1,
      -1,
      1,
      1,
      -1,
      1,
      1, // Front
      -1,
      -1,
      1,
      -1,
      -1,
      -1,
      -1,
      1,
      -1,
      -1,
      1,
      1, // Left
      -1,
      1,
      -1,
      1,
      1,
      -1,
      1,
      1,
      1,
      -1,
      1,
      1, // Top
      -1,
      -1,
      1,
      1,
      -1,
      1,
      1,
      -1,
      -1,
      -1,
      -1,
      -1, // Bottom
    ])

    const indices = new Uint16Array([
      0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21,
      22, 20, 22, 23,
    ])

    const positionBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer)
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW)

    const indexBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW)

    const positionAttributeLocation = gl.getAttribLocation(program, "position")
    gl.enableVertexAttribArray(positionAttributeLocation)
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer)
    gl.vertexAttribPointer(positionAttributeLocation, 3, gl.FLOAT, false, 12, 0)

    // Set up matrices
    const projectionMatrixLocation = gl.getUniformLocation(program, "projectionMatrix")
    const viewMatrixLocation = gl.getUniformLocation(program, "viewMatrix")

    // Matrix utilities
    const multiplyMatrices = (a: number[], b: number[]) => {
      const result = Array(16).fill(0)
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          for (let k = 0; k < 4; k++) {
            result[i * 4 + j] += a[i * 4 + k] * b[k * 4 + j]
          }
        }
      }
      return result
    }

    const createPerspectiveMatrix = (fov: number, aspect: number, near: number, far: number) => {
      const f = 1 / Math.tan(fov / 2)
      const result = Array(16).fill(0)
      result[0] = f / aspect
      result[5] = f
      result[10] = (far + near) / (near - far)
      result[11] = -1
      result[14] = (2 * far * near) / (near - far)
      return result
    }

    const createRotationMatrix = (x: number, y: number) => {
      const cosX = Math.cos(x)
      const sinX = Math.sin(x)
      const cosY = Math.cos(y)
      const sinY = Math.sin(y)

      const rotX = [1, 0, 0, 0, 0, cosX, -sinX, 0, 0, sinX, cosX, 0, 0, 0, 0, 1]

      const rotY = [cosY, 0, sinY, 0, 0, 1, 0, 0, -sinY, 0, cosY, 0, 0, 0, 0, 1]

      return multiplyMatrices(rotY, rotX)
    }

    // Mouse controls
    const onMouseDown = (e: MouseEvent) => {
      mouseDownRef.current = true
      lastMouseRef.current = { x: e.clientX, y: e.clientY }
    }

    const onMouseMove = (e: MouseEvent) => {
      if (!mouseDownRef.current) return

      const deltaX = e.clientX - lastMouseRef.current.x
      const deltaY = e.clientY - lastMouseRef.current.y

      rotationRef.current.y += deltaX * 0.01
      rotationRef.current.x -= deltaY * 0.01

      // Clamp vertical rotation
      const maxAngle = Math.PI / 3
      rotationRef.current.x = Math.max(-maxAngle, Math.min(maxAngle, rotationRef.current.x))

      lastMouseRef.current = { x: e.clientX, y: e.clientY }
    }

    const onMouseUp = () => {
      mouseDownRef.current = false
    }

    canvas.addEventListener("mousedown", onMouseDown)
    canvas.addEventListener("mousemove", onMouseMove)
    canvas.addEventListener("mouseup", onMouseUp)

    // Render loop
    const render = () => {
      const gl = glRef.current
      if (!gl) return

      gl.clearColor(0.1, 0.1, 0.1, 1)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.enable(gl.DEPTH_TEST)

      const aspect = canvas.width / canvas.height
      const projectionMatrix = createPerspectiveMatrix(Math.PI / 4, aspect, 0.1, 100)
      const viewMatrix = createRotationMatrix(rotationRef.current.x, rotationRef.current.y)

      gl.uniformMatrix4fv(projectionMatrixLocation, false, new Float32Array(projectionMatrix))
      gl.uniformMatrix4fv(viewMatrixLocation, false, new Float32Array(viewMatrix))

      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0)
      requestAnimationFrame(render)
    }

    render()

    // Cleanup
    return () => {
      window.removeEventListener("resize", resizeCanvas)
      canvas.removeEventListener("mousedown", onMouseDown)
      canvas.removeEventListener("mousemove", onMouseMove)
      canvas.removeEventListener("mouseup", onMouseUp)
    }
  }, [])

  const handleVRClick = async () => {
    const nav = navigator as NavigatorWithXR
    if (!nav.xr || !canvasRef.current) return

    try {
      const session = await nav.xr.requestSession("immersive-vr", {
        requiredFeatures: ["local-floor"],
        optionalFeatures: ["bounded-floor", "hand-tracking"],
      })
      setVrSession(session)

      session.addEventListener("end", () => {
        setVrSession(null)
      })
    } catch (err) {
      console.error("Failed to start VR session:", err)
    }
  }

  return (
    <div ref={containerRef} className="relative w-full h-full bg-black">
      <canvas
        ref={canvasRef}
        className="w-full h-full display-block"
        style={{ display: "block", touchAction: "none" }}
      />

      {/* UI Overlay */}
      <div className="absolute top-4 left-4 z-10 text-white space-y-2">
        <p className="text-lg font-semibold">{propertyName}</p>
        <p className="text-sm text-gray-300">Drag to look around</p>
        {isVRSupported && <p className="text-xs text-green-400">VR Headset Ready</p>}
      </div>

      {isVRSupported && !vrSession && (
        <Button onClick={handleVRClick} className="absolute bottom-4 left-4 z-10 gap-2 bg-primary hover:bg-primary/90">
          <span>Enter VR</span>
        </Button>
      )}

      {onClose && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-white hover:bg-white/20"
        >
          <X className="w-4 h-4" />
        </Button>
      )}
    </div>
  )
}
