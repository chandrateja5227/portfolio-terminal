import { useState, useEffect, useRef } from 'react';

const MatrixBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Matrix characters (Katakana + Latin)
    const chars = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレゲゼデベペオォコソトノホモヨョロゴゾドボポヴッン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const charArray = chars.split('');
    const fontSize = 16;
    let columns = canvas.width / fontSize;
    const drops = [];

    // Initialize drops
    for (let x = 0; x < columns; x++) {
      drops[x] = 1;
    }

    const draw = () => {
      // Black background with opacity to create trail effect
      ctx.fillStyle = 'rgba(13, 13, 13, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#0F0'; // Green text
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        // Random character
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        
        // Draw the character
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        // Reset drop to top randomly
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        
        // Move drop down
        drops[i]++;
      }
    };

    const intervalId = setInterval(draw, 33); // ~30fps

    return () => {
      clearInterval(intervalId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return <canvas id="matrix-canvas" className="bg-layer" ref={canvasRef} />;
};

const StarsBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const numStars = 200;
    const stars = [];
    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * canvas.width
      });
    }

    const draw = () => {
      ctx.fillStyle = '#0d0d0d';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#fff';

      for (let i = 0; i < stars.length; i++) {
        let star = stars[i];
        star.z -= 2; // speed
        if (star.z <= 0) {
          star.x = Math.random() * canvas.width;
          star.y = Math.random() * canvas.height;
          star.z = canvas.width;
        }

        const k = 128.0 / star.z;
        const px = (star.x - canvas.width / 2) * k + canvas.width / 2;
        const py = (star.y - canvas.height / 2) * k + canvas.height / 2;

        if (px >= 0 && px <= canvas.width && py >= 0 && py <= canvas.height) {
          const size = (1 - star.z / canvas.width) * 3;
          ctx.beginPath();
          ctx.arc(px, py, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const intervalId = setInterval(draw, 30);

    return () => {
      clearInterval(intervalId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return <canvas id="stars-canvas" className="bg-layer" ref={canvasRef} />;
};

const ParticlesBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles = [];
    const particleCount = 100;

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2 + 1,
            vx: Math.random() * 1 - 0.5,
            vy: Math.random() * 1 - 0.5
        });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#00ff41'; // default match green
      // Try to read theme dynamically if possible, or fallback to CSS filter
      
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx = -p.vx;
        if (p.y < 0 || p.y > canvas.height) p.vy = -p.vy;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.closePath();
      });
    };

    const intervalId = setInterval(draw, 30);
    return () => {
      clearInterval(intervalId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return <canvas id="particles-canvas" className="bg-layer" ref={canvasRef} />;
};

const NexusBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const nodes = [];
    const nodeCount = 60;
    const maxDist = 150;

    for (let i = 0; i < nodeCount; i++) {
        nodes.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.8,
            vy: (Math.random() - 0.5) * 0.8
        });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update positions
      nodes.forEach(n => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx = -n.vx;
        if (n.y < 0 || n.y > canvas.height) n.vy = -n.vy;
      });

      // Draw lines
      ctx.lineWidth = 0.5;
      for (let i = 0; i < nodeCount; i++) {
        for (let j = i + 1; j < nodeCount; j++) {
            const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
            if (dist < maxDist) {
                const alpha = 1 - dist / maxDist;
                ctx.strokeStyle = `rgba(0, 255, 65, ${alpha})`;
                ctx.beginPath();
                ctx.moveTo(nodes[i].x, nodes[i].y);
                ctx.lineTo(nodes[j].x, nodes[j].y);
                ctx.stroke();
            }
        }
        // Draw node
        ctx.fillStyle = '#00ff41';
        ctx.beginPath();
        ctx.arc(nodes[i].x, nodes[i].y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const intervalId = setInterval(draw, 30);
    return () => {
      clearInterval(intervalId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return <canvas id="nexus-canvas" className="bg-layer" ref={canvasRef} />;
};

const CodingBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const codeLines = [
      "// =========================================",
      "//  Chandrateja Gollapelly — Software Engineer",
      "// =========================================",
      "",
      "public class ChandratejaBio {",
      "  string Location  = \"Hyderabad, India\";",
      "  string Role      = \"Software Engineer\";",
      "  string Company   = \"WebMD (2022 - Present)\";",
      "  string PrevRole  = \"Software Engineer @ Eidiko Systems (2021)\";",
      "}",
      "",
      "// --- EXPERIENCE ---",
      "class WebMD_AIM {",
      "  // Asset Inventory Management — core platform",
      "  void Achievements() {",
      "    MigratedLegacySystem(.NET4_to_.NET6);",
      "    ReducedDeploymentTime(by: \"50%\");",
      "    OptimizedSolrSearch(records: 3_000_000);",
      "    IntegratedRabbitMQ(for: \"campaign events\");",
      "    ContainerizedWith(Docker, CICD: \"GitLab\");",
      "    Stack = new[] { \".NET Core\", \"Solr\", \"SQL Server\",",
      "                    \"RabbitMQ\", \"Redis\", \"Docker\" };",
      "  }",
      "}",
      "",
      "// --- PROJECTS ---",
      "class RealTimeNotificationService {",
      "  // 2023 · Distributed event-driven notifications",
      "  string[] Tech = { \".NET Core\", \"RabbitMQ\", \"Redis\", \"Docker\" };",
      "  void Architecture() {",
      "    PublishEvent(trigger: \"campaign\");",
      "    RabbitMQ.Route(to: \"subscriber-queues\");",
      "    Redis.Cache(ttl: 300);",
      "    EmailQueue.Process(async: true);",
      "  }",
      "}",
      "",
      "class DistributedAPIGateway {",
      "  // 2023 · Centralized gateway + Redis caching",
      "  string[] Tech = { \".NET Core\", \"Ocelot\", \"Redis\", \"Solr\" };",
      "  void Results() {",
      "    ReducedDBLoad(by: \"40%\");",
      "    JWTMiddleware.Enable();",
      "    RateLimiting.Configure(requests: 1000, per: \"minute\");",
      "  }",
      "}",
      "",
      "class AsyncDataAggregationAPI {",
      "  // 2024 · Python FastAPI + Celery background tasks",
      "  string[] Tech = { \"Python\", \"FastAPI\", \"Celery\", \"RabbitMQ\", \"Redis\" };",
      "  void Workflow() {",
      "    HttpRequest.Receive();",
      "    Celery.DispatchTask(to: RabbitMQ);",
      "    Worker.Process(data: ThirdPartyProviders);",
      "    Redis.Store(result, ttl: 600);",
      "  }",
      "}",
      "",
      "// --- SKILLS ---",
      "static class Skills {",
      "  string[] Languages = { \"C#\", \"Python\", \"JavaScript\", \"SQL\" };",
      "  string[] Frameworks= { \".NET Core\", \"ASP.NET\", \"FastAPI\", \"React\", \"Vue.js\" };",
      "  string[] Databases = { \"SQL Server\", \"Redis\", \"Solr\", \"PostgreSQL\" };",
      "  string[] DevOps    = { \"Docker\", \"GitLab CI/CD\", \"RabbitMQ\", \"AWS\" };",
      "}",
      "",
      "// --- EDUCATION ---",
      "// B.Tech Computer Science — JNTU (2017–2021)",
      "// Certifications: AZ-900 · AWS Cloud Practitioner",
      "",
      "// --- CONTACT ---",
      "// Email   : tcgollapelly@gmail.com",
      "// LinkedIn: linkedin.com/in/chandrateja-gollapelly",
      "// GitHub  : github.com/chandrateja",
      "",
      "// =========================================",
      "//  End of Profile — Type 'help' to explore",
      "// =========================================",
    ];

    let currentLine = 0;
    let currentChar = 0;
    let typedText = [];

    const typeCode = () => {
      ctx.fillStyle = '#0d0d0d';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      const isMobile = window.innerWidth < 768;
      const currentFontSize = isMobile ? 12 : 14;
      const currentLineHeight = currentFontSize * 1.6;
      
      ctx.font = currentFontSize + 'px monospace';

      const maxLines = Math.floor(canvas.height / currentLineHeight) - 1;
      const startY = currentLineHeight;

      // Dim already-typed lines
      typedText.forEach((line, i) => {
        // highlight keywords
        if (line.trim().startsWith('//')) {
          ctx.fillStyle = '#005500';
        } else if (line.includes('class ') || line.includes('void ') || line.includes('static ')) {
          ctx.fillStyle = '#00cc33';
        } else if (line.includes('string') || line.includes('new[]')) {
          ctx.fillStyle = '#00aa44';
        } else {
          ctx.fillStyle = '#007722';
        }
        ctx.fillText(line, 20, startY + i * currentLineHeight);
      });

      if (currentLine < codeLines.length) {
        const currentStr = codeLines[currentLine].substring(0, currentChar);
        ctx.fillStyle = '#00ff41';
        ctx.fillText(currentStr + (Math.floor(Date.now() / 400) % 2 === 0 ? '█' : ' '), 20, startY + typedText.length * currentLineHeight);

        // Type 3 characters per tick for speed
        if (currentChar < codeLines[currentLine].length) {
          currentChar = Math.min(currentChar + 3, codeLines[currentLine].length);
        } else {
          typedText.push(codeLines[currentLine]);
          currentLine++;
          currentChar = 0;
          if (typedText.length > maxLines) {
            typedText.shift();
          }
        }
      } else {
        // All lines typed — pause 6s then restart
        ctx.fillStyle = '#00ff41';
        ctx.fillText('█', 20, startY + typedText.length * currentLineHeight);
        setTimeout(() => {
          currentLine = 0;
          currentChar = 0;
          typedText = [];
        }, 6000);
      }
    };

    const intervalId = setInterval(typeCode, 18);

    return () => {
      clearInterval(intervalId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return <canvas id="coding-canvas" className="bg-layer" style={{ opacity: 0.25 }} ref={canvasRef} />;
};

const GridBackground = () => (
  <div className="bg-layer grid-bg">
    <div className="grid-plane"></div>
  </div>
);

const commandsInfo = {
  about: "Who is Chandrateja Gollapelly?",
  profile: "Read my full summary in a single paragraph",
  experience: "Work experience and background",
  projects: "Showcase of featured projects",
  skills: "Technical competencies and tools",
  education: "Academic background & certifications",
  contact: "How to reach me",
  date: "Display current date and time",
  whoami: "Display current user",
  echo: "Print the given arguments (e.g., echo Hello World)",
  theme: "Toggle between hacker green and amber phosphor themes",
  background: "Change background (matrix, stars, grid, particles, nexus, coding, none)",
  clear: "Clear the terminal output",
  help: "List all available commands",
};

const outputContent = {
  about: `Hello! I'm Chandrateja Gollapelly, a Software Engineer based in Hyderabad, India.
I build scalable, high-performance systems and dynamic user interfaces. 
Passionate about solving complex problems through elegant architecture and clean code.`,

  profile: `Chandrateja Gollapelly is a Software Engineer based in Hyderabad, India, currently working at WebMD. He specializes in building scalable, high-performance distributed systems using .NET Core, RabbitMQ, Docker, Solr, and SQL Server. At WebMD, he modernized the core Asset Inventory Management platform, reducing deployment time by 50% and optimizing asset search across 3-4 million records. His projects include a robust microservices-based URL Shortener handling high traffic with Redis and AWS, and a Distributed API Gateway & Caching Layer reducing database load by 40%. He holds a B.Tech in Computer Science and possesses a strong grasp of both monolithic and event-driven architectures.`,

  experience: `[ Software Engineer @ WebMD ] (2022 - Present)
Worked on AIM (Asset Inventory Management), a core internal platform managing WebMD 
site articles and digital assets.

• Modernized AIM by migrating it to a scalable architecture, reducing deployment time by 50%.
• Optimized asset search and indexing for 3-4M+ records.
• Built distributed microservices cutting manual effort by 25-50%.
• Designed background processing systems for high-volume campaign workflows.

Tech: .NET Core, RabbitMQ, Docker, Solr, SQL Server, GitLab CI/CD`,

  projects: `[ URL Shortener ] (2024)
Developed a microservices-based URL shortener to handle high traffic.
• Built microservices architecture for scalability.
• Implemented hashing + encoding for collision-resistant short URLs.
• Deployed services using Docker on AWS.
Tech: .NET Core, Vue.js, Redis, Solr, Docker, AWS

[ Real-Time Notification Service ] (2023)
Developed a distributed, event-driven notification system for high-throughput messaging.
• Implemented publisher-subscriber architecture using .NET Core and RabbitMQ.
• Designed asynchronous workers to handle email and push notifications.
• Utilized Redis for active rate limiting and caching user delivery preferences.
• Containerized services with Docker and orchestrated with CI/CD pipelines.
Tech: .NET Core, RabbitMQ, Redis, SQL Server, Docker

[ Distributed API Gateway & Caching Layer ] (2023)
Engineered a centralized API Gateway to route traffic and aggregate responses for microservices.
• Implemented highly available Redis caching to reduce database load by 40% on read-heavy endpoints.
• Built custom middleware in .NET Core for JWT authentication, request logging, and rate-limiting.
• Used Solr for fast full-text search aggregation across multiple backend services.
• Monitored system health and request latency using centralized logging and metrics.
Tech: .NET Core, Ocelot (API Gateway), Redis, Solr, Docker

[ Asynchronous Data Aggregation API ] (2024)
Built a high-performance REST API using FastAPI and Python to aggregate data from external third-party providers.
• Implemented background task processing using Celery and RabbitMQ to handle intensive data parsing without blocking HTTP requests.
• Utilized Redis for fast response caching and API rate limiting.
• Containerized the application and deployed using Docker Compose for local environments.
Tech: Python, FastAPI, Celery, RabbitMQ, Redis, Docker`,

  skills: `[ PROGRAMMING ]
C, C#, Python, JavaScript, HTML, CSS, DSA

[ FRAMEWORKS / LIBRARIES ]
.NET, .NET Core, MVC, Web API, Minimal API, Vue.js, React

[ DATABASES ]
SQL Server, PostgreSQL, MongoDB, MySQL, Redis

[ DEVOPS & TOOLS ]
Docker, AWS, RabbitMQ, Solr, GitLab CI/CD`,

  education: `[ B.Tech in Computer Science ] (2019 - 2022)
Hyderabad Institute of Technology and Management
• Participated in coding clubs and workshops.
• Contributed to student projects and competitions.

[ Certifications ]
• KodeCloud (Beginner DevOps)
• NeetCode (DSA)`,

  contact: `Email: chandrateja5227@mail.com
Phone: +91 78938 85227
LinkedIn: linkedin.com/in/chandrateja5227`,

  help: Object.keys(commandsInfo).map(cmd => `${cmd.padEnd(12)} - ${commandsInfo[cmd]}`).join('\n')
};

const WelcomeMessage = () => (
  <div style={{ marginBottom: '1.5rem' }}>
    <div className="ascii-art-container">
      <pre style={{ color: 'var(--term-text)', fontSize: '0.9rem', lineHeight: '1.2' }}>
        {`  ____ _                     _           _        _       
 / ___| |__   __ _ _ __   __| |_ __ __ _| |_ ___ (_) __ _ 
| |   | '_ \\ / _\` | '_ \\ / _\` | '__/ _\` | __/ _ \\| |/ _\` |
| |___| | | | (_| | | | | (_| | | | (_| | ||  __/| | (_| |
 \\____|_| |_|\\__,_|_| |_|\\__,_|_|  \\__,_|\\__\\___|/ |\\__,_|
                                               |__/       `}
      </pre>
    </div>
    <br />
    <div className="output">
{`Welcome to Chandrateja OS v1.0.0
Type 'help' to see a list of available commands.`}
    </div>
  </div>
);

function App() {
  const [history, setHistory] = useState([]);
  const [inputLines, setInputLines] = useState([{ id: Date.now(), text: '' }]);
  const [themeColor, setThemeColor] = useState('#00ff41'); // Default green
  const [bgTheme, setBgTheme] = useState('coding');
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  // Focus input on any click in terminal
  const handleTerminalClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  useEffect(() => {
    // Scroll to bottom whenever history or input changes
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, inputLines]);

  // Apply theme dynamically to root CSS variables if theme changes
  useEffect(() => {
    document.documentElement.style.setProperty('--term-text', themeColor);
    document.documentElement.style.setProperty('--term-text-dim', themeColor === '#00ff41' ? '#008f11' : '#b37700');
  }, [themeColor]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      const rawInput = inputLines[inputLines.length - 1].text.trim();
      const commandParts = rawInput.split(' ');
      const command = commandParts[0].toLowerCase();
      const args = commandParts.slice(1).join(' ');
      
      // Save the command to history
      let newHistory = [...history, { type: 'command', text: rawInput }];
      
      if (command === 'clear') {
        newHistory = [];
      } else if (command === '') {
        // Do nothing on empty enter
      } else if (command === 'date') {
        newHistory.push({ type: 'output', text: new Date().toString() });
      } else if (command === 'whoami') {
        newHistory.push({ type: 'output', text: 'visitor' });
      } else if (command === 'echo') {
        newHistory.push({ type: 'output', text: args });
      } else if (command === 'theme') {
        if (themeColor === '#00ff41') {
          setThemeColor('#ffb000'); // Amber
          newHistory.push({ type: 'output', text: 'Theme changed to Amber Phosphor.' });
        } else {
          setThemeColor('#00ff41'); // Green
          newHistory.push({ type: 'output', text: 'Theme changed to Hacker Green.' });
        }
      } else if (command === 'background' || command === 'bg') {
        const bgTypes = ['matrix', 'stars', 'grid', 'particles', 'nexus', 'coding', 'none'];
        if (bgTypes.includes(args)) {
          setBgTheme(args);
          newHistory.push({ type: 'output', text: `Background changed to ${args}.` });
        } else {
          newHistory.push({ type: 'error', text: `Usage: background <type>. Available: ${bgTypes.join(', ')}` });
        }
      } else if (outputContent[command]) {
        newHistory.push({ type: 'output', text: outputContent[command] });
      } else {
        newHistory.push({ type: 'error', text: `Command not found: ${command}. Type 'help' to see available commands.` });
      }

      setHistory(newHistory);
      setInputLines([...inputLines.slice(0, -1), { id: inputLines[0].id, text: rawInput }, { id: Date.now(), text: '' }]);
    }
  };

  const handleInputChange = (e) => {
    const newLines = [...inputLines];
    newLines[newLines.length - 1].text = e.target.value;
    setInputLines(newLines);
  };

  return (
    <>
      {bgTheme === 'matrix' && <MatrixBackground />}
      {bgTheme === 'stars' && <StarsBackground />}
      {bgTheme === 'grid' && <GridBackground />}
      {bgTheme === 'particles' && <ParticlesBackground />}
      {bgTheme === 'nexus' && <NexusBackground />}
      {bgTheme === 'coding' && <CodingBackground />}
      {/* If 'none', just show standard global background from CSS */}
      <div className="terminal-container" onClick={handleTerminalClick}>
      <div className="terminal-header">
        <div className="mac-buttons">
          <div className="mac-btn btn-close"></div>
          <div className="mac-btn btn-min"></div>
          <div className="mac-btn btn-max"></div>
        </div>
        <div className="terminal-title">chandrateja@portfolio:~</div>
      </div>

      <div className="terminal-body">
        {history.length === 0 && <WelcomeMessage />}

        {history.map((item, index) => (
          item.type === 'command' ? (
            <div key={index} className="prompt">
              <span className="prompt-user">visitor@chandrateja</span>
              <span style={{ color: 'white', margin: '0 8px' }}>:</span>
              <span className="prompt-dir">~</span>
              <span style={{ color: 'white', marginRight: '8px' }}>$</span>
              <span>{item.text}</span>
            </div>
          ) : (
            <div key={index} className="output" style={{ color: item.type === 'error' ? '#ff5f56' : '#ccc' }}>
              {item.text}
            </div>
          )
        ))}

        <div className="prompt">
          <span className="prompt-user">visitor@chandrateja</span>
          <span style={{ color: 'white', margin: '0 8px' }}>:</span>
          <span className="prompt-dir">~</span>
          <span style={{ color: 'white', marginRight: '8px' }}>$</span>
          <div className="command-input-wrapper">
            <input
              ref={inputRef}
              autoFocus
              className="command-input"
              type="text"
              value={inputLines[inputLines.length - 1].text}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              spellCheck="false"
              autoComplete="off"
            />
          </div>
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
    </>
  );
}

export default App;
