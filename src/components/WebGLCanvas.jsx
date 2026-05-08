import { useEffect, useRef } from 'react';

const VS = `attribute vec4 aPos;void main(){gl_Position=aPos;}`;
const FS = `
  precision highp float;
  uniform vec2 u_res;
  uniform float u_time;
  uniform vec2 u_mouse;
  void main(){
    vec2 uv=gl_FragCoord.xy/u_res.xy;
    vec2 mu=u_mouse/u_res;
    float t=u_time*0.3;
    float wave=
      sin(uv.x*4.0+t+uv.y*2.0+mu.x)*0.012+
      sin(uv.x*7.0-t*1.3+uv.y*3.5+mu.y)*0.008+
      sin(uv.y*5.0+t*0.7)*0.01+
      sin((uv.x+uv.y)*9.0+t*0.9)*0.005;
    float d=length(uv-vec2(0.5));
    float vignette=1.0-smoothstep(0.4,0.85,d);
    float brightness=(wave+0.03)*vignette;
    vec3 c1=vec3(0.388,0.4,0.945);
    vec3 c2=vec3(0.506,0.549,0.973);
    vec3 c3=vec3(0.788,0.408,0.969);
    float m1=smoothstep(0.0,1.0,uv.x+wave*3.0);
    float m2=smoothstep(0.0,1.0,uv.y+wave*2.0);
    vec3 color=mix(mix(c1,c2,m1),c3,m2*0.45);
    gl_FragColor=vec4(color*brightness*1.8,brightness*0.9);
  }
`;

export default function WebGLCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext('webgl', { antialias: true, alpha: true });
    if (!gl) return;

    const compile = (src, type) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s); return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(VS, gl.VERTEX_SHADER));
    gl.attachShader(prog, compile(FS, gl.FRAGMENT_SHADER));
    gl.linkProgram(prog); gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');

    let mouse = { x: 0, y: 0 };
    const onMove = e => { mouse.x = e.clientX; mouse.y = e.clientY; };
    window.addEventListener('mousemove', onMove);

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    let raf;
    const start = performance.now();
    const draw = () => {
      const t = (performance.now() - start) / 1000;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uMouse, mouse.x, canvas.height - mouse.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas ref={ref} style={{
      position: 'absolute', inset: 0, width: '100%', height: '100%',
      display: 'block', zIndex: 0, mixBlendMode: 'lighten'
    }} />
  );
}
