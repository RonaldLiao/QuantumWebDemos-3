import { ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";

export function Footer() {
  return (
    <footer className="py-16 px-6 md:px-12 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-semibold mb-4">Quantum Explorer</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              An interactive educational platform for exploring quantum computing concepts through 
              hands-on demonstrations powered by Qiskit.
            </p>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm hover-elevate rounded-md px-3 py-2"
              data-testid="link-github"
            >
              <SiGithub className="w-4 h-4" />
              View on GitHub
            </a>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a 
                  href="#demos" 
                  className="text-sm text-muted-foreground hover-elevate inline-block rounded-md px-3 py-2"
                  data-testid="link-demos"
                >
                  Interactive Demos
                </a>
              </li>
              <li>
                <a 
                  href="#basics" 
                  className="text-sm text-muted-foreground hover-elevate inline-block rounded-md px-3 py-2"
                  data-testid="link-basics"
                >
                  Quantum Basics
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-sm text-muted-foreground hover-elevate inline-block rounded-md px-3 py-2"
                  data-testid="link-about"
                >
                  About This Project
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Learn More</h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="https://qiskit.org" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover-elevate inline-flex items-center gap-2 rounded-md px-3 py-2"
                  data-testid="link-qiskit"
                >
                  Qiskit Documentation
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a 
                  href="https://quantum-computing.ibm.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover-elevate inline-flex items-center gap-2 rounded-md px-3 py-2"
                  data-testid="link-ibm-quantum"
                >
                  IBM Quantum Experience
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a 
                  href="https://learn.qiskit.org" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover-elevate inline-flex items-center gap-2 rounded-md px-3 py-2"
                  data-testid="link-qiskit-learning"
                >
                  Qiskit Learning Resources
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              Built with Qiskit • React • Tailwind CSS
            </p>
            <p className="text-sm text-muted-foreground">
              Educational demonstration project
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
