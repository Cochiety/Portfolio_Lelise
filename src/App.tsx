import { Download, Mail, Linkedin, Send, Building2, FileText, Users, Phone, Calendar, Briefcase, Award, Heart } from 'lucide-react';
import profilePhoto from './assets/profile.jpg';

function App() {
  return (
    <div className="min-h-screen bg-cloud">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-navy/95 backdrop-blur-sm shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <span className="text-cloud font-bold text-xl">LD</span>
            <div className="hidden sm:flex items-center gap-8">
              <a href="#about" className="text-cloud/80 hover:text-mauve transition-colors text-sm font-medium">About</a>
              <a href="#experience" className="text-cloud/80 hover:text-mauve transition-colors text-sm font-medium">Experience</a>
              <a href="#skills" className="text-cloud/80 hover:text-mauve transition-colors text-sm font-medium">Skills</a>
              <a href="#contact" className="text-cloud/80 hover:text-mauve transition-colors text-sm font-medium">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-20 min-h-screen flex items-center bg-gradient-to-br from-cloud via-cloud to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Content */}
            <div className="order-2 md:order-1 space-y-6">
              <div className="space-y-4">
                <p className="text-mauve font-semibold tracking-wide uppercase text-sm">Welcome to my portfolio</p>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-maroon leading-tight">
                  Lelise<br />Deksisa
                </h1>
                <p className="text-lg md:text-xl text-maroon/80 font-medium leading-relaxed">
                  Construction Technology Professional, Business Administrator & Client Relations Specialist
                </p>
              </div>

              <p className="text-maroon/70 leading-relaxed text-base md:text-lg">
                A resilient, adaptable, and hardworking professional possessing a unique blend of technical expertise and high-touch client service experience. With a BSc in Construction Technology and Management and a BA in Business Administration, I bring a structured approach to problem-solving and operational efficiency. I excel in fast-paced environments—from manufacturing workshops to high-volume call centers—and pride myself on my ability to manage stress while fostering seamless communication within diverse teams. Fluent in English and a native speaker of Afaan Oromo, I am dedicated to bridging technical site requirements with client needs to ensure exceptional service delivery.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <a href="/liyecv.pdf" download="Lelise Deksisa CV.pdf" className="bg-[#C79A99] text-[#E3EBF2] px-6 py-2 rounded-lg font-bold">
                  <Download className="w-5 h-5" />
                  Download Resume
                </a>
                <a href="#contact" className="btn-primary bg-transparent border-2 border-mauve text-mauve hover:bg-mauve hover:text-white">
                  <Mail className="w-5 h-5" />
                  Get In Touch
                </a>
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="order-1 md:order-2 flex justify-center">
              <div className="relative">
                <img 
                 src={profilePhoto} 
                 alt="Lelise Deksisa" 
                 className="w-64 h-64 rounded-full object-cover shadow-lg border-4 border-[#C79A99]" 
                />
                <div className="absolute -bottom-4 -right-4 bg-mauve text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  <span className="font-medium text-sm">Available for Work</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title inline-block relative">
              Professional Experience
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-mauve rounded-full"></div>
            </h2>
            <p className="mt-6 text-maroon/70 max-w-2xl mx-auto">
              Building expertise across construction, administration, and client relations
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-mauve/20 rounded-full"></div>

            <div className="space-y-12 lg:space-y-16">
              {/* Experience 1 */}
              <div className="relative flex flex-col md:flex-row items-start gap-8">
                <div className="flex-1 md:text-right md:pr-12">
                  <div className="card-dark inline-block w-full max-w-lg">
                    <div className="flex items-center gap-3 mb-4 text-mauve md:justify-end">
                      <Building2 className="w-6 h-6" />
                      <span className="text-xs uppercase tracking-wider font-semibold">Property Management</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Property Manager</h3>
                    <p className="text-mauve font-medium mb-3">Sanis Apartment</p>
                    <ul className="space-y-2 text-cloud/80">
                      <li className="flex items-center gap-2 md:justify-end">
                        <span>Primary contact point for all tenant inquiries</span>
                      </li>
                      <li className="flex items-center gap-2 md:justify-end">
                        <span>Conducted property viewings and tours</span>
                      </li>
                      <li className="flex items-center gap-2 md:justify-end">
                        <span>Maintained high-standard guest relations</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-mauve rounded-full items-center justify-center shadow-lg">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div className="flex-1 md:pl-12 flex items-center">
                  <div className="flex items-center gap-3 text-maroon">
                    <Calendar className="w-5 h-5 text-mauve" />
                    <span className="font-semibold">June 2025 – Present</span>
                  </div>
                </div>
              </div>

              {/* Experience 2 */}
              <div className="relative flex flex-col md:flex-row-reverse items-start gap-8">
                <div className="flex-1 md:text-left md:pl-12">
                  <div className="card-dark inline-block w-full max-w-lg">
                    <div className="flex items-center gap-3 mb-4 text-mauve">
                      <Briefcase className="w-6 h-6" />
                      <span className="text-xs uppercase tracking-wider font-semibold">Construction</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Construction Administrator</h3>
                    <p className="text-mauve font-medium mb-3">WIIRTUU CONSTRUCTION PLC</p>
                    <ul className="space-y-2 text-cloud/80">
                      <li className="flex items-center gap-2">
                        <span>Construction document management and organization</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span>Site planning and scheduling coordination</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span>Inter-departmental communication and coordination</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-mauve rounded-full items-center justify-center shadow-lg">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div className="flex-1 md:pr-12 md:text-right flex items-center md:justify-end">
                  <div className="flex items-center gap-3 text-maroon">
                    <Calendar className="w-5 h-5 text-mauve" />
                    <span className="font-semibold">March 2024 – March 2025</span>
                  </div>
                </div>
              </div>

              {/* Experience 3 */}
              <div className="relative flex flex-col md:flex-row items-start gap-8">
                <div className="flex-1 md:text-right md:pr-12">
                  <div className="card-dark inline-block w-full max-w-lg">
                    <div className="flex items-center gap-3 mb-4 text-mauve md:justify-end">
                      <Phone className="w-6 h-6" />
                      <span className="text-xs uppercase tracking-wider font-semibold">Customer Service</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Customer Service Representative</h3>
                    <p className="text-mauve font-medium mb-3">ISON for Safaricom</p>
                    <ul className="space-y-2 text-cloud/80">
                      <li className="flex items-center gap-2 md:justify-end">
                        <span>Professional inquiry handling</span>
                      </li>
                      <li className="flex items-center gap-2 md:justify-end">
                        <span>Customer satisfaction management</span>
                      </li>
                      <li className="flex items-center gap-2 md:justify-end">
                        <span>High-volume call center operations</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-mauve rounded-full items-center justify-center shadow-lg">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div className="flex-1 md:pl-12 flex items-center">
                  <div className="flex items-center gap-3 text-maroon">
                    <Calendar className="w-5 h-5 text-mauve" />
                    <span className="font-semibold">October 2023 – March 2024</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 lg:py-32 bg-cloud">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title inline-block relative">
              Skills Matrix
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-mauve rounded-full"></div>
            </h2>
            <p className="mt-6 text-maroon/70 max-w-2xl mx-auto">
              A comprehensive blend of technical expertise and professional competencies
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {/* Technical Skills */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-maroon/5">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-mauve" />
                </div>
                <h3 className="text-xl font-bold text-maroon">Technical</h3>
              </div>
              <ul className="space-y-3">
                {['Construction Technology', 'SAP Software', 'Quantity Estimation', 'Document Management', 'Site Planning', 'Technical Drafting'].map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-maroon/80">
                    <div className="w-2 h-2 bg-mauve rounded-full"></div>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            {/* Operational Skills */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-maroon/5">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-mauve" />
                </div>
                <h3 className="text-xl font-bold text-maroon">Operational</h3>
              </div>
              <ul className="space-y-3">
                {['Business Administration', 'Procurement', 'Scheduling', 'Resource Allocation', 'Quality Control', 'Process Optimization'].map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-maroon/80">
                    <div className="w-2 h-2 bg-mauve rounded-full"></div>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            {/* Soft Skills */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-maroon/5">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center">
                  <Heart className="w-6 h-6 text-mauve" />
                </div>
                <h3 className="text-xl font-bold text-maroon">Soft Skills</h3>
              </div>
              <ul className="space-y-3">
                {['Attention to Detail', 'Time Management', 'Stress Management', 'Teamwork', 'Multilingual Communication', 'Problem Solving', 'Adaptability', 'Client Relations'].map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-maroon/80">
                    <div className="w-2 h-2 bg-mauve rounded-full"></div>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Education Highlight */}
          <div className="mt-12 bg-navy rounded-2xl p-8 lg:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-cloud mb-4">Education</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-mauve/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-mauve" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-cloud">BSc in Construction Technology and Management</h4>
                      <p className="text-cloud/70 text-sm">Technical Foundation</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-mauve/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-mauve" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-cloud">BA in Business Administration</h4>
                      <p className="text-cloud/70 text-sm">Administrative Excellence</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center md:text-right">
                <p className="text-cloud/70 mb-3">Languages</p>
                <div className="flex flex-wrap gap-3 justify-center md:justify-end">
                  <span className="px-4 py-2 bg-mauve/20 text-mauve rounded-full text-sm font-medium">English (Fluent)</span>
                  <span className="px-4 py-2 bg-mauve/20 text-mauve rounded-full text-sm font-medium">Afaan Oromo (Native)</span>
                  <span className="px-4 py-2 bg-mauve/20 text-mauve rounded-full text-sm font-medium">Amharic (Native)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer id="contact" className="bg-navy py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-mauve mb-4">Let's Connect</h2>
            <p className="text-cloud/70 max-w-xl mx-auto">
              Ready to discuss opportunities or collaborate on your next project
            </p>
          </div>

          <div className="flex flex-col items-center gap-8">
            {/* Email */}
            <a
              href="mailto:lelodeks@gmail.com"
              className="flex items-center gap-3 bg-white/10 hover:bg-white/15 transition-colors px-8 py-4 rounded-xl"
            >
              <Mail className="w-6 h-6 text-mauve" />
              <span className="text-cloud text-lg font-medium">lelodeks@gmail.com</span>
            </a>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-14 h-14 bg-white/10 hover:bg-mauve/20 transition-colors rounded-xl flex items-center justify-center group"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6 text-cloud group-hover:text-mauve transition-colors" />
              </a>
              <a
                href="#"
                className="w-14 h-14 bg-white/10 hover:bg-mauve/20 transition-colors rounded-xl flex items-center justify-center group"
                aria-label="Telegram"
              >
                <Send className="w-6 h-6 text-cloud group-hover:text-mauve transition-colors" />
              </a>
            </div>

            <p className="text-cloud/50 text-sm mt-4">@Liye95 on Telegram</p>
            <p className="text-cloud/50 text-sm">+251935092086</p>
          </div>

          <div className="mt-20 pt-8 border-t border-white/10 text-center">
            <p className="text-cloud/50 text-sm">Lelise Deksisa</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
