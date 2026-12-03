const { useState, useEffect, useRef } = React;

        const useReveal = () => {
            useEffect(() => {
                const reveals = document.querySelectorAll('[class*="reveal"]');
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('active');
                        }
                    });
                }, { threshold: 0.1 });

                reveals.forEach(el => observer.observe(el));
                return () => observer.disconnect();
            }, []);
        };

        const Icon = ({ name, className, style }) => {
            useEffect(() => {
                if (window.lucide) {
                    window.lucide.createIcons();
                }
            }, [name]);
            return <i data-lucide={name} className={className} style={style}></i>;
        };

        const ConfettiCaps = () => {
            const [caps, setCaps] = useState([]);
            useEffect(() => {
                const newCaps = Array.from({ length: 15 }).map((_, i) => ({
                    id: i,
                    left: `${Math.random() * 100}vw`,
                    animationDuration: `${Math.random() * 10 + 10}s`, // 10 to 20 seconds
                    animationDelay: `${Math.random() * 15}s`, // stagger start times
                    size: Math.random() * 15 + 15, // 15px to 30px
                    opacity: Math.random() * 0.4 + 0.1 // 0.1 to 0.5 opacity
                }));
                setCaps(newCaps);
            }, []);

            return (
                <div className="fixed inset-0 pointer-events-none overflow-hidden z-[1]">
                    {caps.map(cap => (
                        <div 
                            key={cap.id} 
                            className="cap-drop text-llc-yellow"
                            style={{
                                left: cap.left,
                                animationDuration: cap.animationDuration,
                                animationDelay: cap.animationDelay,
                                opacity: cap.opacity
                            }}
                        >
                            <Icon name="graduation-cap" style={{ width: cap.size, height: cap.size }} />
                        </div>
                    ))}
                </div>
            );
        };

        const MusicPlayer = () => {
            const [isPlaying, setIsPlaying] = useState(false);
            const audioRef = useRef(null);
            const musicUrl = "https://lexiconlanguagecenter.edu.my/images/mp3/Imagine%20Dragons%20-%20Believer%20(Lyrics).mp3";

            useEffect(() => {
                const audio = audioRef.current;
                if (!audio) return;

                const attemptPlay = () => {
                    if (!audio.paused) return;
                    audio.play().then(() => {
                        setIsPlaying(true);
                        ['click', 'touchstart', 'keydown'].forEach(e => 
                            window.removeEventListener(e, attemptPlay)
                        );
                    }).catch(() => {});
                };

                attemptPlay();

                ['click', 'touchstart', 'keydown'].forEach(e => {
                    window.addEventListener(e, attemptPlay);
                });

                return () => {
                    ['click', 'touchstart', 'keydown'].forEach(e => {
                        window.removeEventListener(e, attemptPlay);
                    });
                };
            }, []);

            const togglePlay = () => {
                if (isPlaying) audioRef.current.pause();
                else audioRef.current.play().catch(()=>{});
                setIsPlaying(!isPlaying);
            };

            return (
                <div className="fixed bottom-4 left-4 md:bottom-6 md:left-6 z-[100] flex items-center group bg-black/80 backdrop-blur-lg p-2 rounded-full border border-llc-yellow/30 shadow-2xl reveal-pop">
                    <audio ref={audioRef} src={musicUrl} loop autoPlay />
                    <button 
                        onClick={togglePlay}
                        className={`p-2 md:p-3 rounded-full transition-all transform hover:scale-110 flex items-center justify-center ${isPlaying ? 'bg-llc-yellow text-black' : 'bg-white/10 text-llc-yellow'}`}
                    >
                        <Icon name={isPlaying ? "music-4" : "play"} className={`w-4 h-4 md:w-5 md:h-5 ${isPlaying ? 'animate-spin-slow' : ''}`} />
                    </button>
                    <div className={`overflow-hidden transition-all duration-500 flex flex-col justify-center ${isPlaying ? 'w-24 md:w-32 ml-2 md:ml-3 opacity-100' : 'w-0 opacity-0'}`}>
                        <span className="text-[8px] md:text-[10px] text-llc-yellow font-black uppercase tracking-tighter leading-none">Now Playing</span>
                        <span className="text-[7px] md:text-[9px] text-white/60 font-bold truncate">Imagine Dragons - Believer</span>
                    </div>
                </div>
            );
        };

        const ImageSlider = ({ images }) => {
            const [currentIndex, setCurrentIndex] = useState(0);

            useEffect(() => {
                const interval = setInterval(() => {
                    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
                }, 5000);
                return () => clearInterval(interval);
            }, [images.length]);

            return (
                <div className="relative w-full max-w-5xl mx-auto overflow-hidden rounded-3xl md:rounded-[3rem] shadow-2xl group border-4 md:border-[10px] border-white reveal-jump">
                    <div className="flex transition-transform duration-1000 ease-in-out h-[250px] sm:h-[400px] md:h-[550px]"
                        style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                        {images.map((img, idx) => (
                            <div key={idx} className="w-full flex-shrink-0 relative overflow-hidden">
                                <img src={img} alt={`Slide ${idx + 1}`} className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-[3s]" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                            </div>
                        ))}
                    </div>

                    <button onClick={() => setCurrentIndex(prev => prev === 0 ? images.length - 1 : prev - 1)} className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-llc-yellow hover:text-black text-white p-2 md:p-3 rounded-full backdrop-blur-md transition-all opacity-0 group-hover:opacity-100">
                        <Icon name="chevron-left" className="w-4 h-4 md:w-5 md:h-5" />
                    </button>
                    <button onClick={() => setCurrentIndex(prev => prev === images.length - 1 ? 0 : prev + 1)} className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-llc-yellow hover:text-black text-white p-2 md:p-3 rounded-full backdrop-blur-md transition-all opacity-0 group-hover:opacity-100">
                        <Icon name="chevron-right" className="w-4 h-4 md:w-5 md:h-5" />
                    </button>

                    <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 md:space-x-3">
                        {images.map((_, idx) => (
                            <button 
                                key={idx} 
                                onClick={() => setCurrentIndex(idx)}
                                className={`h-1.5 transition-all duration-300 rounded-full ${currentIndex === idx ? 'w-8 md:w-10 bg-llc-yellow' : 'w-2 bg-white/30 hover:bg-white'}`}
                            />
                        ))}
                    </div>
                </div>
            );
        };

        const PolicyModal = ({ isOpen, onClose, title, content }) => {
            if (!isOpen) return null;
            return (
                <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose}></div>
                    <div className={`relative bg-white w-full max-w-4xl max-h-[85vh] rounded-3xl md:rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden transition-all duration-500 ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
                        <div className="p-6 md:p-8 border-b flex justify-between items-center bg-gray-50">
                            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter italic text-gray-900">{title}</h3>
                            <button className="text-gray-400 hover:text-black transition-colors p-2" onClick={onClose}>
                                <Icon name="x" className="w-6 h-6 md:w-8 md:h-8" />
                            </button>
                        </div>
                        <div className="p-6 md:p-10 overflow-y-auto text-gray-600 leading-relaxed space-y-6">
                            {content}
                        </div>
                        <div className="p-6 md:p-8 border-t flex justify-end bg-gray-50">
                            <button onClick={onClose} className="bg-black text-white px-8 py-3 rounded-xl font-bold uppercase tracking-widest hover:bg-llc-yellow hover:text-black transition-all">Close</button>
                        </div>
                    </div>
                </div>
            );
        };

        const SendAnimation = ({ status }) => {
            if (status === 'idle') return null;
            
            const messages = {
                sending: "Departing for Lexicon...",
                success: "Message Delivered!",
                error: "Landing Failed. Please try again."
            };

            return (
                <div className="fixed inset-0 z-[500] flex items-center justify-center pointer-events-auto">
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-2xl animate-in fade-in duration-500"></div>
                    <div className="relative flex flex-col items-center">
                        {status === 'sending' && (
                            <div className="relative w-32 h-32 md:w-48 md:h-48 flex items-center justify-center">
                                <div className="absolute inset-0 border-4 border-llc-yellow/20 rounded-full animate-ping"></div>
                                <div className="absolute inset-2 border-2 border-llc-yellow/40 rounded-full animate-spin-slow"></div>
                                <div className="animate-bounce">
                                    <Icon name="send" className="w-12 h-12 md:w-16 md:h-16 text-llc-yellow -rotate-45" />
                                </div>
                            </div>
                        )}
                        {status === 'success' && (
                            <div className="bg-llc-yellow p-6 md:p-8 rounded-full shadow-[0_0_80px_rgba(255,215,0,0.4)] reveal-pop">
                                <Icon name="check" className="w-16 h-16 md:w-20 md:h-20 text-black stroke-[4px]" />
                            </div>
                        )}
                        {status === 'error' && (
                            <div className="bg-red-500 p-6 md:p-8 rounded-full shadow-[0_0_80px_rgba(239,68,68,0.4)] reveal-pop">
                                <Icon name="x" className="w-16 h-16 md:w-20 md:h-20 text-white stroke-[4px]" />
                            </div>
                        )}
                        <h3 className={`mt-8 md:mt-12 text-2xl md:text-5xl font-black uppercase tracking-tighter italic reveal-jump text-center px-4 ${status === 'error' ? 'text-red-400' : 'text-llc-yellow'}`}>
                            {messages[status]}
                        </h3>
                        {status === 'sending' && (
                            <div className="mt-6 flex flex-col items-center">
                                <p className="text-white/60 font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs animate-pulse">Engines Starting...</p>
                                <div className="w-48 h-1 bg-white/10 rounded-full mt-4 overflow-hidden">
                                    <div className="h-full bg-llc-yellow animate-[marquee_2s_linear_infinite]"></div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            );
        };

        const CountdownOverlay = ({ targetDate, onFinish }) => {
            const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            const [isVisible, setIsVisible] = useState(true);

            useEffect(() => {
                const timer = setInterval(() => {
                    const now = new Date().getTime();
                    const distance = targetDate - now;

                    if (distance < 0) {
                        clearInterval(timer);
                        setIsVisible(false);
                        onFinish();
                        return;
                    }

                    setTimeLeft({
                        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                        seconds: Math.floor((distance % (1000 * 60)) / 1000)
                    });
                }, 1000);

                return () => clearInterval(timer);
            }, [targetDate, onFinish]);

            if (!isVisible) return null;

            const Unit = ({ value, label }) => (
                <div className="flex flex-col items-center">
                    <div className="bg-black/40 backdrop-blur-md border border-llc-yellow/30 w-16 h-16 md:w-24 md:h-24 rounded-2xl flex items-center justify-center mb-2 shadow-[0_0_20px_rgba(255,215,0,0.1)] transition-all">
                        <span className="text-2xl md:text-5xl font-black text-llc-yellow italic">{value.toString().padStart(2, '0')}</span>
                    </div>
                    <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-white/40">{label}</span>
                </div>
            );

            return (
                <div className="fixed inset-0 z-[600] flex items-center justify-center overflow-hidden animate-in fade-in duration-1000">
                    <div className="absolute inset-0 bg-[#050505]">
                        <div className="absolute inset-0 opacity-20 hero-zoom">
                            <img src="https://images.unsplash.com/photo-1523050335392-9ae824979603?auto=format&fit=crop&w=1950&q=80" className="w-full h-full object-cover" />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black"></div>
                        
                        <div className="absolute top-0 -left-4 w-96 h-96 bg-llc-yellow/10 rounded-full mix-blend-screen filter blur-3xl animate-blob"></div>
                        <div className="absolute bottom-0 -right-4 w-96 h-96 bg-blue-500/5 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000"></div>
                    </div>

                    <div className="relative z-10 text-center px-4 max-w-4xl">
                        <div className="flex justify-center mb-8 md:mb-12 animate-bounce">
                            <img src="https://lexiconlanguagecenter.edu.my/images/logo/Lexicon_Logo_no_background.png" className="h-32 md:h-48 w-auto filter drop-shadow-[0_0_25px_rgba(255,215,0,0.4)]" />
                        </div>
                        
                        <div className="inline-block px-4 py-1.5 border border-llc-yellow/30 rounded-full mb-6 bg-llc-yellow/5 backdrop-blur-md">
                            <h2 className="text-llc-yellow font-bold tracking-[0.4em] uppercase text-[10px] md:text-xs animate-pulse">Launching Very Soon</h2>
                        </div>
                        
                        <h1 className="text-3xl md:text-7xl font-black text-white mb-10 md:mb-16 tracking-tighter uppercase italic leading-tight">
                            THE NEW <span className="text-llc-yellow">LEXICON</span> <br className="hidden md:block"/> EXPERIENCE IS ARRIVING
                        </h1>

                        <div className="flex justify-center space-x-4 md:space-x-8 mb-12 md:mb-20">
                            <Unit value={timeLeft.days} label="Days" />
                            <Unit value={timeLeft.hours} label="Hours" />
                            <Unit value={timeLeft.minutes} label="Mins" />
                            <Unit value={timeLeft.seconds} label="Secs" />
                        </div>

                        <div className="flex flex-col items-center space-y-6">
                            <div className="flex items-center space-x-3 text-white/40 text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] bg-white/5 py-3 px-6 rounded-full border border-white/10">
                                <Icon name="clock" className="w-4 h-4 md:w-5 md:h-5 text-llc-yellow" />
                                <span>Official Reveal: April 30, 03:00 PM</span>
                            </div>
                            <div className="flex flex-col items-center space-y-2 mt-4 opacity-40">
                                <p className="text-[8px] font-bold uppercase tracking-[0.3em] text-white/50">
                                    Developed by <a href="https://itman.my" target="_blank" rel="noopener noreferrer" className="text-llc-yellow hover:underline transition-all">IT MAN TECHNOLOGIES</a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            );
        };

        const App = () => {
            const [isMenuOpen, setIsMenuOpen] = useState(false);
            const [isAgentModalOpen, setIsAgentModalOpen] = useState(false);
            const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
            const [isTermsOpen, setIsTermsOpen] = useState(false);
            const [sendStatus, setSendStatus] = useState('idle');
            const [scrolled, setScrolled] = useState(false);
            const [scrollProgress, setScrollProgress] = useState(0);
            const [wordIndex, setWordIndex] = useState(0);
            const [isChangingWord, setIsChangingWord] = useState(false);
            useReveal();

            const cycleWords = ['GLOBAL POTENTIAL', 'FUTURE', 'CAREER', 'SUCCESS'];

            useEffect(() => {
                const handleScroll = () => {
                    setScrolled(window.scrollY > 50);
                    const totalScroll = document.documentElement.scrollTop;
                    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                    const scroll = `${totalScroll / windowHeight}`;
                    setScrollProgress(scroll);
                };
                window.addEventListener('scroll', handleScroll);
                return () => window.removeEventListener('scroll', handleScroll);
            }, []);

            useEffect(() => {
                const wordInterval = setInterval(() => {
                    setIsChangingWord(true);
                    setTimeout(() => {
                        setWordIndex((prev) => (prev + 1) % cycleWords.length);
                        setIsChangingWord(false);
                    }, 500); // Wait for fade out
                }, 3000); // Change word every 3 seconds
                return () => clearInterval(wordInterval);
            }, []);

            const logoUrl = "https://lexiconlanguagecenter.edu.my/images/logo/Lexicon_Logo_no_background.png";
            
            const navLinks = [
                { name: 'Home', href: '#' },
                { name: 'About', href: '#about' },
                { name: 'Facilities', href: '#facilities' },
                { name: 'Courses', href: '#courses' },
                { name: 'Admission', href: '#admission' },
                { name: 'Partnership', href: '#partnership' },
                { name: 'Living', href: '#accommodation' },
                { name: 'Team', href: '#team' },
                { name: 'Contact', href: '#contact' },
            ];

            const accommodationImages = [
                "https://lexiconlanguagecenter.edu.my/images/Laman%20Suria%20Accommodation/AC1.jpg",
                "https://lexiconlanguagecenter.edu.my/images/Laman%20Suria%20Accommodation/AC2.jpg",
                "https://lexiconlanguagecenter.edu.my/images/Laman%20Suria%20Accommodation/AC3.jpg",
                "https://lexiconlanguagecenter.edu.my/images/Laman%20Suria%20Accommodation/AC4.jpg",
                "https://lexiconlanguagecenter.edu.my/images/Laman%20Suria%20Accommodation/AC5.jpg",
            ];

            const OrgMember = ({ name, role, phone, delay = "" }) => (
                <div className={`flex flex-col items-center text-center bg-gray-50/90 backdrop-blur-sm rounded-xl shadow-md p-4 w-44 md:w-52 mx-auto border-t-4 border-llc-yellow hover:scale-105 transition-all duration-300 cursor-pointer reveal-pop ${delay}`}>
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center mb-2">
                        <Icon name="user" className="w-5 h-5 md:w-6 md:h-6 text-gray-400" />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 text-xs md:text-sm leading-tight mb-1">{name}</h4>
                        <p className="text-[8px] md:text-[9px] uppercase tracking-wider font-black text-yellow-600">{role}</p>
                        {phone && <p className="text-[8px] font-bold text-gray-500 mt-1">{phone}</p>}
                    </div>
                </div>
            );

            const GalleryItem = ({ src, title, description, delay = "" }) => (
                <div className={`group relative overflow-hidden rounded-3xl md:rounded-[2rem] bg-black aspect-video cursor-pointer reveal-pop ${delay}`}>
                    <img src={src} alt={title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 md:p-6 text-left">
                        <h4 className="text-llc-yellow font-black text-base md:text-lg mb-1 uppercase tracking-tighter">{title}</h4>
                        <p className="text-white/80 text-[8px] md:text-[10px] font-medium uppercase tracking-widest">{description}</p>
                    </div>
                </div>
            );

            return (
                <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden relative">
                    <ConfettiCaps />

                    <SendAnimation status={sendStatus} />

                    <PolicyModal 
                        isOpen={isPrivacyOpen} 
                        onClose={() => setIsPrivacyOpen(false)} 
                        title="Privacy Policy" 
                        content={(
                            <div className="space-y-6">
                                <section>
                                    <h4 className="text-xl font-black text-gray-900 mb-2 uppercase italic">1. INTRODUCTION</h4>
                                    <p>Lexicon Language Center ("we", "us", or "our") is committed to protecting your personal data in accordance with the <strong>Personal Data Protection Act 2010 (PDPA)</strong> of Malaysia.</p>
                                </section>
                                <section>
                                    <h4 className="text-xl font-black text-gray-900 mb-2 uppercase italic">2. COLLECTION OF PERSONAL DATA</h4>
                                    <p>We may collect personal data such as your name, passport/NRIC number, contact details, academic history, and financial information when you inquire or register for our courses.</p>
                                </section>
                                <section>
                                    <h4 className="text-xl font-black text-gray-900 mb-2 uppercase italic">3. PURPOSE OF COLLECTION</h4>
                                    <p>Your data is collected to process your enrollment, manage visa applications with EMGS, provide academic services, and communicate updates or promotional offers related to our center.</p>
                                </section>
                                <section>
                                    <h4 className="text-xl font-black text-gray-900 mb-2 uppercase italic">4. DISCLOSURE TO THIRD PARTIES</h4>
                                    <p>We may share your data with government authorities (EMGS, Immigration), academic partners, and service providers solely for the purposes mentioned above.</p>
                                </section>
                                <section>
                                    <h4 className="text-xl font-black text-gray-900 mb-2 uppercase italic">5. DATA SECURITY & RETENTION</h4>
                                    <p>We implement strict security measures to protect your data. Data is retained only as long as necessary to fulfill legal and academic requirements.</p>
                                </section>
                                <section>
                                    <h4 className="text-xl font-black text-gray-900 mb-2 uppercase italic">6. YOUR RIGHTS</h4>
                                    <p>You have the right to access, correct, or withdraw consent for the use of your personal data by contacting our administration office at <strong>admin@lexiconlanguagecenter.edu.my</strong>.</p>
                                </section>
                            </div>
                        )} 
                    />

                    <PolicyModal 
                        isOpen={isTermsOpen} 
                        onClose={() => setIsTermsOpen(false)} 
                        title="Terms of Service" 
                        content={(
                            <div className="space-y-6">
                                <section>
                                    <h4 className="text-xl font-black text-gray-900 mb-2 uppercase italic">1. ACCEPTANCE OF TERMS</h4>
                                    <p>By accessing this website or enrolling in our courses, you agree to comply with these Terms of Service and all applicable Malaysian laws and regulations.</p>
                                </section>
                                <section>
                                    <h4 className="text-xl font-black text-gray-900 mb-2 uppercase italic">2. ENROLLMENT & FEES</h4>
                                    <p>All fees must be paid according to the provided schedule. Enrollment is only confirmed once initial registration fees are received and academic documents are verified.</p>
                                </section>
                                <section>
                                    <h4 className="text-xl font-black text-gray-900 mb-2 uppercase italic">3. VISA & IMMIGRATION</h4>
                                    <p>International students are responsible for maintaining valid visa status. We assist with EMGS applications but are not liable for rejections by immigration authorities due to student non-compliance.</p>
                                </section>
                                <section>
                                    <h4 className="text-xl font-black text-gray-900 mb-2 uppercase italic">4. ATTENDANCE & CONDUCT</h4>
                                    <p>Students must maintain a minimum attendance of 80% as per Malaysian immigration requirements. Disruptive behavior may result in disciplinary action or termination of enrollment.</p>
                                </section>
                                <section>
                                    <h4 className="text-xl font-black text-gray-900 mb-2 uppercase italic">5. REFUND POLICY</h4>
                                    <p>Registration fees are generally non-refundable. Balance payments (Medical, Visa, Insurance) may be refundable if applications are rejected by authorities, subject to our refund processing rules.</p>
                                </section>
                                <section>
                                    <h4 className="text-xl font-black text-gray-900 mb-2 uppercase italic">6. GOVERNING LAW</h4>
                                    <p>These terms are governed by the laws of Malaysia, and any disputes shall be resolved in the courts of Kuala Lumpur.</p>
                                </section>
                            </div>
                        )} 
                    />



                    {/* Scroll Progress Bar */}
                    <div className="fixed top-0 left-0 h-1 bg-llc-yellow z-[300] transition-all duration-75 ease-out shadow-[0_0_10px_#FFD700]" style={{ width: `${scrollProgress * 100}%` }}></div>
                    
                    <MusicPlayer />

                    {/* Navbar */}
                    <nav className={`fixed w-full z-[100] transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-xl shadow-lg py-2' : 'bg-transparent py-4'}`}>
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
                            <div className={`flex items-center space-x-2 group cursor-pointer reveal-left transition-all duration-500 ${scrolled ? 'scale-90' : 'scale-100'}`}>
                                <img src={logoUrl} alt="LLC Logo" className="h-20 sm:h-24 md:h-28 w-auto transition-transform duration-500 group-hover:scale-110" />
                            </div>

                            <div className="hidden lg:flex space-x-4 xl:space-x-6 reveal-right">
                                {navLinks.map((link) => (
                                    <a key={link.name} href={link.href} className={`font-bold text-[8px] xl:text-[10px] uppercase tracking-[0.1em] xl:tracking-[0.2em] transition-all hover:text-llc-yellow relative group ${scrolled ? 'text-gray-700' : 'text-white'}`}>
                                        {link.name}
                                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-llc-yellow transition-all group-hover:w-full rounded-full"></span>
                                    </a>
                                ))}
                            </div>

                            <button className={`lg:hidden p-2 rounded-xl backdrop-blur-md transition-all ${scrolled ? 'bg-gray-100 text-black' : 'bg-black/40 text-white border border-white/20'}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
                                <Icon name={isMenuOpen ? 'x' : 'menu'} className="w-6 h-6 sm:w-7 sm:h-7" />
                            </button>
                        </div>
                    </nav>

                    {/* Mobile Menu (Moved outside nav to prevent backdrop-blur from breaking fixed positioning) */}
                    <div className={`lg:hidden fixed inset-0 bg-black/95 backdrop-blur-3xl z-[110] flex flex-col items-center justify-center space-y-6 transition-all duration-500 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
                        <button className="absolute top-6 right-6 text-white" onClick={() => setIsMenuOpen(false)}>
                            <Icon name="x" className="w-8 h-8" />
                        </button>
                        <img src={logoUrl} alt="Logo" className="h-28 sm:h-36 w-auto mb-6" />
                        {navLinks.map((link, i) => (
                            <a key={link.name} href={link.href} className="text-white text-2xl sm:text-3xl font-black uppercase tracking-tighter hover:text-llc-yellow" onClick={() => setIsMenuOpen(false)}>
                                {link.name}
                            </a>
                        ))}
                    </div>

                    {/* Agent Application Modal */}
                    <div className={`fixed inset-0 z-[200] flex items-center justify-center p-4 transition-all duration-500 ${isAgentModalOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                        <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setIsAgentModalOpen(false)}></div>
                        <div className={`relative bg-white w-full max-w-2xl rounded-3xl md:rounded-[2.5rem] p-6 md:p-10 shadow-2xl transition-transform duration-500 ${isAgentModalOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-10'}`}>
                            <button className="absolute top-6 right-6 text-gray-400 hover:text-black transition-colors" onClick={() => setIsAgentModalOpen(false)}>
                                <Icon name="x" className="w-6 h-6 md:w-8 md:h-8" />
                            </button>
                            <h3 className="text-2xl md:text-3xl font-black uppercase mb-2 tracking-tighter italic">Partner Registration</h3>
                            <p className="text-gray-500 font-medium mb-6 md:mb-8 text-sm md:text-base">Join our global network of education agents. Fill out the form below and our team will get back to you.</p>
                            
                            <form 
                                onSubmit={async (e) => {
                                    e.preventDefault();
                                    setSendStatus('sending');
                                    const formData = new FormData(e.target);
                                    try {
                                        const res = await fetch('send_agent_email.php', { method: 'POST', body: formData });
                                        if(res.ok) { 
                                            setSendStatus('success');
                                            e.target.reset(); 
                                            setTimeout(() => {
                                                setSendStatus('idle');
                                                setIsAgentModalOpen(false);
                                            }, 2500);
                                        }
                                        else { 
                                            setSendStatus('error');
                                            setTimeout(() => setSendStatus('idle'), 3000);
                                        }
                                    } catch (err) { 
                                        setSendStatus('error');
                                        setTimeout(() => setSendStatus('idle'), 3000);
                                    }
                                }}
                                className="space-y-4"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input type="text" name="agency_name" required placeholder="AGENCY NAME" className="w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl font-black text-[10px] md:text-xs text-gray-900 focus:border-llc-yellow outline-none transition-colors" />
                                    <input type="text" name="contact_person" required placeholder="CONTACT PERSON" className="w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl font-black text-[10px] md:text-xs text-gray-900 focus:border-llc-yellow outline-none transition-colors" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input type="email" name="email" required placeholder="EMAIL ADDRESS" className="w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl font-black text-[10px] md:text-xs text-gray-900 focus:border-llc-yellow outline-none transition-colors" />
                                    <input type="tel" name="phone" required placeholder="PHONE NUMBER" className="w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl font-black text-[10px] md:text-xs text-gray-900 focus:border-llc-yellow outline-none transition-colors" />
                                </div>
                                <input type="text" name="country" required placeholder="COUNTRY OF OPERATION" className="w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl font-black text-[10px] md:text-xs text-gray-900 focus:border-llc-yellow outline-none transition-colors" />
                                <textarea name="message" required placeholder="TELL US ABOUT YOUR AGENCY..." className="w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl font-black text-[10px] md:text-xs text-gray-900 focus:border-llc-yellow outline-none transition-colors" rows="3"></textarea>
                                <button type="submit" className="w-full bg-llc-yellow text-black py-4 rounded-xl font-black uppercase tracking-[0.1em] text-sm hover:bg-black hover:text-white transition-all shadow-lg mt-2">SUBMIT APPLICATION</button>
                            </form>
                        </div>
                    </div>

                    {/* Hero Section */}
                    <section id="home" className="relative min-h-[100svh] flex items-center justify-center bg-gray-900 text-white overflow-hidden pt-20 pb-10">
                        {/* Glowing Orbs */}
                        <div className="absolute top-0 -left-4 w-72 h-72 bg-llc-yellow rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                        <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>

                        <div className="absolute inset-0 z-0 opacity-50">
                            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1950&q=80" alt="Students" className="w-full h-full object-cover hero-zoom" />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 via-gray-900/20 to-gray-900 z-0"></div>

                        <div className="relative z-10 w-full max-w-5xl px-4 sm:px-6 text-center">
                            <div className="inline-block px-4 py-1.5 sm:px-5 sm:py-1.5 border border-llc-yellow/30 rounded-full mb-4 sm:mb-6 bg-llc-yellow/5 backdrop-blur-md reveal-pop">
                                <h2 className="text-llc-yellow font-bold tracking-[0.2em] sm:tracking-[0.4em] uppercase text-[8px] sm:text-[10px] md:text-xs">Language For Life</h2>
                            </div>
                            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-6 sm:mb-8 leading-[1.1] tracking-tighter reveal-jump break-words">
                                UNLOCK YOUR <br className="hidden sm:block"/>
                                <span className={`text-llc-yellow relative inline-block text-cycle ${isChangingWord ? 'hidden-up' : 'visible'}`}>
                                    {cycleWords[wordIndex]}
                                </span>
                            </h1>
                            <p className="text-sm sm:text-lg md:text-2xl mb-8 sm:mb-12 text-gray-200 max-w-3xl mx-auto font-light leading-relaxed reveal delay-200 px-2">Leading provider for high-quality English courses and Malaysian preparatory programs in the heart of Kuala Lumpur.</p>
                            <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 reveal-jump delay-300 w-full sm:w-auto px-4 sm:px-0">
                                <a href="#courses" className="bg-llc-yellow text-black px-6 py-4 sm:px-10 rounded-full font-black text-sm sm:text-md hover:bg-white transition-all shadow-xl flex items-center justify-center group w-full sm:w-auto text-center">
                                    EXPLORE COURSES <Icon name="arrow-up-right" className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </a>
                                <a href="#contact" className="backdrop-blur-md border-2 border-white/30 text-white px-6 py-4 sm:px-10 rounded-full font-black text-sm sm:text-md hover:bg-white hover:text-black transition-all w-full sm:w-auto text-center">GET IN TOUCH</a>
                            </div>
                        </div>
                    </section>

                    {/* Infinite Marquee Section */}
                    <div className="bg-llc-yellow text-black py-4 md:py-6 overflow-hidden relative border-y-4 border-black z-20">
                        <div className="marquee-content flex items-center space-x-8 text-xl md:text-3xl font-black uppercase tracking-[0.2em] italic">
                            {[...Array(2)].map((_, i) => (
                                <div key={i} className="flex items-center space-x-8 whitespace-nowrap px-4">
                                    <span>LANGUAGE FOR LIFE</span>
                                    <Icon name="star" className="w-6 h-6 md:w-8 md:h-8 fill-black" />
                                    <span>LEARN</span>
                                    <Icon name="star" className="w-6 h-6 md:w-8 md:h-8 fill-black" />
                                    <span>GROW</span>
                                    <Icon name="star" className="w-6 h-6 md:w-8 md:h-8 fill-black" />
                                    <span>EXCEL</span>
                                    <Icon name="star" className="w-6 h-6 md:w-8 md:h-8 fill-black" />
                                    <span>ACHIEVE</span>
                                    <Icon name="star" className="w-6 h-6 md:w-8 md:h-8 fill-black" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* About Section */}
                    <section id="about" className="py-16 md:py-24 bg-white">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
                            <div className="reveal-left">
                                <h3 className="text-llc-yellow font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[8px] sm:text-[10px] mb-3 sm:mb-4">Company Overview</h3>
                                <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-gray-900 mb-6 md:mb-8 tracking-tighter leading-tight uppercase">The trusted name <br className="hidden sm:block"/>in education.</h2>
                                <p className="text-gray-500 mb-8 md:mb-10 text-base sm:text-lg leading-relaxed font-light italic">
                                    Lexicon Language Center is a trusted education provider known for academic excellence. We serve local and global students in the heart of Kuala Lumpur.
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                                    <div className="bg-gray-50 p-5 sm:p-6 rounded-2xl border-t-4 border-llc-yellow reveal-pop">
                                        <div className="text-2xl sm:text-3xl font-black mb-1">150+</div>
                                        <div className="text-[8px] sm:text-[9px] uppercase font-bold text-gray-400">Target 2025 Students</div>
                                    </div>
                                    <div className="bg-gray-50 p-5 sm:p-6 rounded-2xl border-t-4 border-llc-yellow reveal-pop delay-100">
                                        <div className="text-2xl sm:text-3xl font-black mb-1">1000</div>
                                        <div className="text-[8px] sm:text-[9px] uppercase font-bold text-gray-400">Target 2030 Students</div>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-6 reveal-right">
                                <div className="bg-gray-900 p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] text-white shadow-xl hover:-translate-y-2 transition-transform duration-500">
                                    <h4 className="text-lg md:text-xl font-black mb-3 md:mb-4 uppercase tracking-tighter flex items-center text-llc-yellow italic">
                                        <Icon name="eye" className="w-4 h-4 md:w-5 md:h-5 mr-2 md:mr-3" /> OUR VISION
                                    </h4>
                                    <p className="text-gray-400 text-base md:text-lg italic font-light leading-relaxed">"To be recognised as an outstanding school totally committed to the education and well-being of its students."</p>
                                </div>
                                <div className="bg-llc-yellow p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] text-black shadow-xl hover:-translate-y-2 transition-transform duration-500">
                                    <h4 className="text-lg md:text-xl font-black mb-3 md:mb-4 uppercase tracking-tighter flex items-center italic">
                                        <Icon name="rocket" className="w-4 h-4 md:w-5 md:h-5 mr-2 md:mr-3" /> OUR MISSION
                                    </h4>
                                    <p className="text-black/70 text-base md:text-lg italic font-bold leading-relaxed">"Developing language and communication skills within a well-nurtured student-centered environment."</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Facilities Section */}
                    <section id="facilities" className="py-16 md:py-24 bg-gray-50 text-center">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6">
                            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 reveal-pop">OUR FACILITIES</h2>
                            <div className="w-12 sm:w-16 h-1 bg-llc-yellow mx-auto rounded-full mb-10 md:mb-16"></div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
                                <GalleryItem src="https://lexiconlanguagecenter.edu.my/images/Class/RC1.png" title="Reception" description="Modern Welcoming Lobby" />
                                <GalleryItem src="https://lexiconlanguagecenter.edu.my/images/Class/C1.png" title="Classroom 1" description="High-Tech Setup" delay="delay-100" />
                                <GalleryItem src="https://lexiconlanguagecenter.edu.my/images/Class/C2.png" title="Classroom 2" description="Collaborative Space" delay="delay-200" />
                            </div>
                        </div>
                    </section>

                    {/* Courses Section */}
                    <section id="courses" className="relative py-16 md:py-24 bg-gray-900 text-white text-center border-t border-white/10 overflow-hidden">
                        {/* Glowing Orbs */}
                        <div className="absolute top-1/2 left-0 w-96 h-96 bg-llc-yellow/10 rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
                        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000"></div>

                        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
                            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 reveal-pop">OUR COURSES</h2>
                            <div className="w-12 sm:w-16 h-1 bg-llc-yellow mx-auto rounded-full mb-10 md:mb-16"></div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 text-left">
                                <div className="hover-glow-card bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl hover:-translate-y-2 transition-transform reveal-left z-10 bg-clip-padding">
                                    <div className="bg-llc-yellow text-black px-4 py-1.5 rounded-full inline-block font-black text-[10px] uppercase tracking-widest mb-6">English</div>
                                    <h3 className="text-2xl md:text-4xl font-black mb-4 uppercase italic">Intensive English</h3>
                                    <p className="text-gray-400 font-light leading-relaxed mb-8">Comprehensive English language training designed to rapidly improve your reading, writing, listening, and speaking skills for academic and professional success.</p>
                                    <a href="#admission" className="text-llc-yellow font-bold uppercase tracking-wider text-sm flex items-center hover:text-white transition-colors group">
                                        Enroll Now <Icon name="arrow-right" className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </a>
                                </div>
                                <div className="hover-glow-card bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl hover:-translate-y-2 transition-transform reveal-right delay-100 z-10 bg-clip-padding">
                                    <div className="bg-llc-yellow text-black px-4 py-1.5 rounded-full inline-block font-black text-[10px] uppercase tracking-widest mb-6">Language</div>
                                    <h3 className="text-2xl md:text-4xl font-black mb-4 uppercase italic">Mandarin</h3>
                                    <p className="text-gray-400 font-light leading-relaxed mb-8">Build practical Mandarin communication skills through structured lessons in speaking, listening, reading, and writing for everyday and professional use.</p>
                                    <a href="#admission" className="text-llc-yellow font-bold uppercase tracking-wider text-sm flex items-center hover:text-white transition-colors group">
                                        Enroll Now <Icon name="arrow-right" className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </a>
                                </div>
                                <div className="hover-glow-card bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl hover:-translate-y-2 transition-transform reveal-pop delay-200 z-10 bg-clip-padding">
                                    <div className="bg-llc-yellow text-black px-4 py-1.5 rounded-full inline-block font-black text-[10px] uppercase tracking-widest mb-6">Language</div>
                                    <h3 className="text-2xl md:text-4xl font-black mb-4 uppercase italic">Bahasa Melayu</h3>
                                    <p className="text-gray-400 font-light leading-relaxed mb-8">Master the national language of Malaysia with our structured courses designed for conversational fluency and professional proficiency.</p>
                                    <a href="#admission" className="text-llc-yellow font-bold uppercase tracking-wider text-sm flex items-center hover:text-white transition-colors group">
                                        Enroll Now <Icon name="arrow-right" className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </a>
                                </div>
                                <div className="hover-glow-card bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl hover:-translate-y-2 transition-transform reveal-pop delay-300 z-10 bg-clip-padding">
                                    <div className="bg-white text-black px-4 py-1.5 rounded-full inline-block font-black text-[10px] uppercase tracking-widest mb-6">Language</div>
                                    <h3 className="text-2xl md:text-4xl font-black mb-4 uppercase italic">Japanese</h3>
                                    <p className="text-gray-400 font-light leading-relaxed mb-8">Learn Japanese from basics to advanced levels. Improve your speaking, listening, reading, and writing skills for travel, work, or JLPT preparation.</p>
                                    <a href="#admission" className="text-white font-bold uppercase tracking-wider text-sm flex items-center hover:text-llc-yellow transition-colors group">
                                        Enroll Now <Icon name="arrow-right" className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </a>
                                </div>
                                <div className="hover-glow-card bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl hover:-translate-y-2 transition-transform reveal-pop delay-400 z-10 bg-clip-padding">
                                    <div className="bg-llc-yellow text-black px-4 py-1.5 rounded-full inline-block font-black text-[10px] uppercase tracking-widest mb-6">Language</div>
                                    <h3 className="text-2xl md:text-4xl font-black mb-4 uppercase italic">French</h3>
                                    <p className="text-gray-400 font-light leading-relaxed mb-8">Immerse yourself in the French language and culture. Our courses cover conversational French, grammar, and vocabulary for personal and professional growth.</p>
                                    <a href="#admission" className="text-llc-yellow font-bold uppercase tracking-wider text-sm flex items-center hover:text-white transition-colors group">
                                        Enroll Now <Icon name="arrow-right" className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </a>
                                </div>
                                <div className="hover-glow-card bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl hover:-translate-y-2 transition-transform reveal-pop delay-400 z-10 bg-clip-padding">
                                    <div className="bg-white text-black px-4 py-1.5 rounded-full inline-block font-black text-[10px] uppercase tracking-widest mb-6">Exam Prep</div>
                                    <h3 className="text-2xl md:text-4xl font-black mb-4 uppercase italic">IELTS Preparation</h3>
                                    <p className="text-gray-400 font-light leading-relaxed mb-8">Targeted training strategies, mock exams, and personalized feedback to help you achieve your required band score in the IELTS examination.</p>
                                    <a href="#admission" className="text-white font-bold uppercase tracking-wider text-sm flex items-center hover:text-llc-yellow transition-colors group">
                                        Enroll Now <Icon name="arrow-right" className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Admission Section */}
                    <section id="admission" className="py-16 md:py-24 bg-white">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6">
                            <div className="text-center mb-10 md:mb-16">
                                <h2 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 reveal-jump">ADMISSION</h2>
                                <div className="w-12 sm:w-16 h-1 bg-llc-yellow mx-auto rounded-full"></div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                                <div className="bg-gray-50 p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] border-t-8 border-llc-yellow shadow-lg reveal-left">
                                    <h3 className="text-xl md:text-2xl font-black uppercase mb-6 md:mb-8 tracking-tighter italic">Documents</h3>
                                    <ul className="space-y-4 md:space-y-6">
                                        {["Passport (All Pages)", "Passport Photo (White Background)", "Secondary School Leaving Certificate"].map((item, i) => (
                                            <li key={i} className="flex items-center space-x-3 md:space-x-4 reveal-pop delay-100">
                                                <div className="bg-llc-yellow p-1.5 md:p-2 rounded-lg flex-shrink-0"><Icon name="check" className="w-3 h-3 md:w-4 md:h-4 text-black" /></div>
                                                <span className="text-base md:text-lg font-bold text-gray-800">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="bg-gray-900 p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] text-white shadow-2xl reveal-pop">
                                    <h3 className="text-xl md:text-2xl font-black uppercase mb-6 md:mb-8 tracking-tighter text-llc-yellow italic">Payment Stages</h3>
                                    <div className="space-y-6 md:space-y-8">
                                        {[
                                            { stage: "Stage 1", amt: "RM 3,500", desc: "Initial Registration" },
                                            { stage: "Stage 2", amt: "Upon e-VAL", desc: "Visa Approval Letter" },
                                            { stage: "Stage 3", amt: "Prior Arrival", desc: "Before Departure" }
                                        ].map((step, i) => (
                                            <div key={i} className="border-l-2 border-llc-yellow/30 pl-4 md:pl-6 relative reveal-right">
                                                <div className="absolute -left-[5px] md:-left-[7px] top-0 w-2 h-2 md:w-3 md:h-3 bg-llc-yellow rounded-full"></div>
                                                <p className="text-llc-yellow font-black text-[8px] md:text-[9px] uppercase tracking-widest mb-1">{step.stage}</p>
                                                <p className="text-xl md:text-2xl font-black mb-0.5">{step.amt}</p>
                                                <p className="text-[9px] md:text-[10px] text-gray-400 font-medium">{step.desc}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-gray-50 p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] border-t-8 border-llc-yellow shadow-lg reveal-right md:col-span-2 lg:col-span-1">
                                    <h3 className="text-xl md:text-2xl font-black uppercase mb-4 md:mb-6 tracking-tighter italic">Refund Policy</h3>
                                    <div className="space-y-4 md:space-y-6">
                                        <p className="text-sm md:text-md font-bold italic leading-relaxed text-gray-700">Balance payments (Medical, Visa, Insurance) are refundable if rejected.</p>
                                        <div className="p-4 md:p-5 bg-white border border-red-100 border-l-4 border-l-red-500 rounded-xl md:rounded-2xl">
                                            <p className="text-[9px] md:text-[11px] font-black text-red-900 leading-tight">NO REFUNDS IF REJECTED DUE TO MEDICAL OR COMPLIANCE ISSUES.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Partnership Section */}
                    <section id="partnership" className="py-16 md:py-24 bg-gray-50">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6">
                            <div className="bg-llc-yellow p-8 sm:p-12 md:p-20 rounded-3xl md:rounded-[4rem] text-black relative overflow-hidden shadow-2xl reveal-jump">
                                <div className="relative z-10 text-center">
                                    <h2 className="text-3xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter leading-tight mb-4 md:mb-8 reveal-pop italic">PARTNERS WANTED</h2>
                                    <p className="text-base sm:text-xl md:text-3xl font-bold max-w-4xl mx-auto mb-10 md:mb-16 opacity-80">Recruit students for quality education and earn attractive commissions.</p>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 text-left">
                                        <div className="bg-white/40 p-6 md:p-8 rounded-2xl md:rounded-[2.5rem] backdrop-blur-md reveal-left">
                                            <h4 className="text-lg md:text-xl font-black mb-4 md:mb-6 uppercase italic">Benefits</h4>
                                            <ul className="space-y-2 md:space-y-3 font-bold text-sm md:text-md">
                                                {["Competitive Commission", "Fast Enrollment", "Academic Support", "Timely Payments"].map(item => (
                                                    <li key={item} className="flex items-center space-x-3">
                                                        <div className="w-4 h-4 md:w-5 md:h-5 bg-black rounded-full flex items-center justify-center flex-shrink-0"><Icon name="check" className="w-2 h-2 md:w-3 md:h-3 text-white" /></div>
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="bg-black text-white p-6 md:p-8 rounded-2xl md:rounded-[2.5rem] shadow-2xl reveal-right">
                                            <h4 className="text-lg md:text-xl font-black mb-4 md:mb-6 uppercase text-llc-yellow italic">Join Us</h4>
                                            <p className="text-sm md:text-md opacity-70 mb-6 md:mb-8">We are looking for student recruitment agents and education agencies worldwide.</p>
                                            <button onClick={() => setIsAgentModalOpen(true)} className="w-full bg-llc-yellow text-black py-3 md:py-4 rounded-xl md:rounded-2xl font-black text-base md:text-lg hover:bg-white transition-all uppercase tracking-tighter">Apply Now</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Accommodation */}
                    <section id="accommodation" className="py-16 md:py-24 bg-white text-center">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6">
                            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tighter mb-2 md:mb-4 reveal-pop">LAMAN SURIA</h2>
                            <p className="text-gray-500 font-bold uppercase tracking-[0.2em] md:tracking-[0.4em] text-[8px] md:text-[10px] mb-10 md:mb-16 reveal delay-100">Premium student living in Kuala Lumpur</p>
                            
                            <ImageSlider images={accommodationImages} />

                            <div className="mt-10 md:mt-16 bg-gray-900 p-6 md:p-10 rounded-3xl md:rounded-[3rem] shadow-2xl inline-block max-w-3xl border-t-8 border-llc-yellow reveal-jump mx-4 sm:mx-0">
                                <Icon name="home" className="text-llc-yellow w-8 h-8 md:w-12 md:h-12 mx-auto mb-4 md:mb-6 float-anim" />
                                <h3 className="text-xl md:text-2xl font-black mb-3 md:mb-4 uppercase tracking-tighter text-white italic">Strategic Comfort</h3>
                                <p className="text-gray-400 font-light text-base md:text-xl leading-relaxed italic">Safe, convenient, and fully equipped facilities at Laman Suria.</p>
                            </div>
                        </div>
                    </section>

                    {/* Team Section */}
                    <section id="team" className="py-16 md:py-24 bg-gray-50 reveal">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
                            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tighter mb-10 md:mb-20 reveal-pop">ORGANISATION CHART</h2>
                            
                            {/* Scrollable Container for Mobile */}
                            <div className="w-full overflow-x-auto hide-scrollbar pb-6">
                                <div className="relative w-max lg:w-full min-w-full inline-block mx-auto pb-6 md:pb-12 px-4 md:px-0">
                                    <OrgMember name="Dr. Loganathan" role="Founder / Director" />
                                    <div className="org-line reveal"></div>
                                    <OrgMember name="Vilvamalar Arioli" role="Principal" delay="delay-100" />
                                    <div className="org-line reveal delay-200"></div>
                                    <div className="relative pt-6 md:pt-12">
                                        <div className="absolute top-0 left-[10%] right-[10%] h-0.5 bg-llc-yellow/20 reveal"></div>
                                        <div className="grid grid-cols-5 gap-4 sm:gap-8 md:gap-16">
                                            <div className="relative">
                                                <div className="absolute top-[-1.5rem] md:top-[-3rem] left-1/2 w-0.5 h-[1.5rem] md:h-[3rem] bg-llc-yellow/20 reveal delay-200"></div>
                                                <OrgMember name="Logeetha Prabhakaran" role="International Student Officer" delay="delay-300" />
                                            </div>
                                            <div className="relative">
                                                <div className="absolute top-[-1.5rem] md:top-[-3rem] left-1/2 w-0.5 h-[1.5rem] md:h-[3rem] bg-llc-yellow/20 reveal delay-200"></div>
                                                <OrgMember name="Peraveen Maniam" role="Center Manager / Lecturer" delay="delay-300" />
                                            </div>
                                            <div className="relative">
                                                <div className="absolute top-[-1.5rem] md:top-[-3rem] left-1/2 w-0.5 h-[1.5rem] md:h-[3rem] bg-llc-yellow/20 reveal delay-200"></div>
                                                <OrgMember name="Mary Wong Poh Mee" role="Beauty and Wellness Department" phone="01127293679" delay="delay-300" />
                                            </div>
                                            <div className="relative">
                                                <div className="absolute top-[-1.5rem] md:top-[-3rem] left-1/2 w-0.5 h-[1.5rem] md:h-[3rem] bg-llc-yellow/20 reveal delay-200"></div>
                                                <OrgMember name="Mr Sivabalan" role="Student Marketing Manager" phone="+60165579364" delay="delay-300" />
                                            </div>
                                            <div className="relative">
                                                <div className="absolute top-[-1.5rem] md:top-[-3rem] left-1/2 w-0.5 h-[1.5rem] md:h-[3rem] bg-llc-yellow/20 reveal delay-200"></div>
                                                <OrgMember name="Rafil Ramli" role="Corporate Finance Director" phone="+60 19-236 2222" delay="delay-300" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p className="text-[10px] text-gray-400 md:hidden mt-2 italic animate-pulse">Swipe to see full chart</p>
                        </div>
                    </section>

                    {/* Contact Section */}
                    <section id="contact" className="py-16 md:py-24 bg-white">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6">
                            <div className="grid lg:grid-cols-12 gap-8 md:gap-12">
                                {/* Left Side: Details & Form Stacked */}
                                <div className="lg:col-span-5 flex flex-col space-y-12 md:space-y-16">
                                    <div className="reveal-left">
                                        <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase mb-8 md:mb-12 tracking-tighter italic text-center lg:text-left">GET IN <span className="text-llc-yellow">TOUCH</span></h2>
                                        <div className="space-y-6 md:space-y-10">
                                            {[
                                                { icon: 'map-pin', title: 'Location', detail: 'C-7-3 Block C, Megan Avenue 1,\n189, Jalan Tun Razak 50400,\nKuala Lumpur, Malaysia.' },
                                                { icon: 'phone-call', title: 'Office', detail: '+603-78876578' },
                                                { icon: 'smartphone', title: 'Direct Line', detail: '+6016-2203789' },
                                                { icon: 'mail', title: 'Email', detail: 'admin@lexiconlanguagecenter.edu.my' }
                                            ].map((item, i) => (
                                                <div key={i} className="flex items-start space-x-4 md:space-x-6 group reveal-pop" style={{animationDelay: `${i*100}ms`}}>
                                                    <div className="bg-llc-yellow p-3 md:p-4 rounded-xl md:rounded-2xl text-black group-hover:scale-110 transition-transform flex-shrink-0">
                                                        <Icon name={item.icon} className="w-5 h-5 md:w-6 md:h-6" />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-black text-lg md:text-xl mb-1 text-gray-900 uppercase tracking-wider italic">{item.title}</h4>
                                                        {item.title === 'Email' ? (
                                                        <a href={`mailto:${item.detail}`} className="text-gray-500 text-sm md:text-md leading-relaxed font-bold whitespace-pre-line hover:text-llc-yellow transition-colors">{item.detail}</a>
                                                    ) : (
                                                        <p className="text-gray-500 text-sm md:text-md leading-relaxed font-bold whitespace-pre-line">{item.detail}</p>
                                                    )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="bg-gray-900 p-6 sm:p-8 md:p-10 rounded-3xl md:rounded-[2.5rem] shadow-2xl reveal-left">
                                        <h3 className="text-2xl md:text-3xl font-black mb-6 md:mb-8 uppercase tracking-tighter text-white italic text-center md:text-left">Course Inquiry</h3>
                                        <form 
                                            onSubmit={async (e) => {
                                                e.preventDefault();
                                                setSendStatus('sending');
                                                const formData = new FormData(e.target);
                                                try {
                                                    const res = await fetch('send_email.php', { method: 'POST', body: formData });
                                                    if(res.ok) { 
                                                        setSendStatus('success');
                                                        e.target.reset(); 
                                                        setTimeout(() => setSendStatus('idle'), 2500);
                                                    }
                                                    else { 
                                                        setSendStatus('error');
                                                        setTimeout(() => setSendStatus('idle'), 3000);
                                                    }
                                                } catch (err) { 
                                                    setSendStatus('error');
                                                    setTimeout(() => setSendStatus('idle'), 3000);
                                                }
                                            }}
                                            className="space-y-4 md:space-y-5"
                                        >
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                                                <input type="text" name="first_name" required placeholder="FIRST NAME" className="w-full p-3 bg-white/5 border border-white/10 md:border-2 rounded-xl text-white focus:border-llc-yellow outline-none transition-all font-black text-[10px] md:text-xs" />
                                                <input type="text" name="last_name" required placeholder="LAST NAME" className="w-full p-3 bg-white/5 border border-white/10 md:border-2 rounded-xl text-white focus:border-llc-yellow outline-none transition-all font-black text-[10px] md:text-xs" />
                                            </div>
                                            <input type="email" name="email" required placeholder="EMAIL ADDRESS" className="w-full p-3 bg-white/5 border border-white/10 md:border-2 rounded-xl text-white focus:border-llc-yellow outline-none transition-all font-black text-[10px] md:text-xs" />
                                            <textarea name="message" required placeholder="HOW CAN WE HELP YOU?" className="w-full p-3 bg-white/5 border border-white/10 md:border-2 rounded-xl text-white focus:border-llc-yellow outline-none transition-all font-black text-[10px] md:text-xs" rows="3"></textarea>
                                            <button type="submit" className="w-full bg-llc-yellow text-black py-4 rounded-xl font-black uppercase tracking-[0.1em] text-sm md:text-md hover:bg-white transition-all shadow-2xl mt-2">SEND MESSAGE</button>
                                        </form>
                                    </div>
                                </div>

                                {/* Right Side: Tall Map */}
                                <div className="lg:col-span-7 h-[400px] lg:h-auto min-h-[500px] rounded-3xl md:rounded-[3rem] overflow-hidden shadow-2xl border-[6px] md:border-[10px] border-gray-100 reveal-right map-container mt-12 lg:mt-0">
                                    <iframe 
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.7630737402613!2d101.71457062560047!3d3.1620309736695464!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc49cf1985e1f3%3A0x1c93c2a6d1db1ccd!2sPusat%20Bahasa%20Lexicon%20(Cawangan%20Megan%20Avenue%201)!5e0!3m2!1sen!2smy!4v1714376400000!5m2!1sen!2smy" 
                                        width="100%" 
                                        height="100%" 
                                        style={{ border: 0, minHeight: '100%' }} 
                                        allowFullScreen="" 
                                        loading="lazy" 
                                    ></iframe>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Footer Section */}
                    <footer className="bg-[#050505] text-white py-20 md:py-32 overflow-hidden relative border-t border-white/5">
                        {/* Decorative Background Elements */}
                        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-llc-yellow/50 to-transparent"></div>
                        <div className="absolute top-0 left-1/4 w-96 h-96 bg-llc-yellow/5 rounded-full blur-[120px] pointer-events-none"></div>
                        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none"></div>

                        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 pb-16 border-b border-white/10">
                                {/* Brand Column */}
                                <div className="lg:col-span-5 space-y-8">
                                    <div className="relative inline-block">
                                        <div className="absolute inset-0 bg-llc-yellow/20 blur-2xl rounded-full scale-150 opacity-50"></div>
                                        <img src={logoUrl} alt="Logo" className="h-24 md:h-32 w-auto relative z-10" />
                                    </div>
                                    <p className="text-white/40 text-lg md:text-xl leading-relaxed font-light italic max-w-md">
                                        "To be recognised as an outstanding school totally committed to the education and well-being of its students."
                                    </p>
                                </div>

                                {/* Quick Links */}
                                <div className="lg:col-span-3 grid grid-cols-1 gap-8">
                                    <div>
                                        <h4 className="text-llc-yellow font-black uppercase text-xs tracking-[0.3em] mb-8">Navigation</h4>
                                        <div className="flex flex-col space-y-4">
                                            {['Home', 'About', 'Courses', 'Admission', 'Partnership'].map((item) => (
                                                <a key={item} href={`#${item.toLowerCase()}`} className="text-white/60 hover:text-white transition-colors font-bold text-lg uppercase tracking-widest flex items-center group">
                                                    <span className="w-0 group-hover:w-4 h-px bg-llc-yellow mr-0 group-hover:mr-3 transition-all"></span>
                                                    {item}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Contact Info */}
                                <div className="lg:col-span-4">
                                    <h4 className="text-llc-yellow font-black uppercase text-xs tracking-[0.3em] mb-8">Contact Us</h4>
                                    <div className="space-y-6">
                                        <div className="flex items-start space-x-4">
                                            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                                                <Icon name="map-pin" className="w-5 h-5 text-llc-yellow" />
                                            </div>
                                            <p className="text-white/60 text-sm leading-relaxed">
                                                C-7-3 Block C, Megan Avenue 1, 189, Jalan Tun Razak 50400, Kuala Lumpur, Malaysia.
                                            </p>
                                        </div>
                                        <div className="flex items-center space-x-4">
                                            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                                                <Icon name="phone" className="w-5 h-5 text-llc-yellow" />
                                            </div>
                                            <p className="text-white/60 text-sm">+603-78876578</p>
                                        </div>
                                        <div className="flex items-center space-x-4">
                                            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                                                <Icon name="mail" className="w-5 h-5 text-llc-yellow" />
                                            </div>
                                            <a href="mailto:admin@lexiconlanguagecenter.edu.my" className="text-white/60 text-sm hover:text-llc-yellow transition-colors">admin@lexiconlanguagecenter.edu.my</a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Bar */}
                            <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                                <div className="flex flex-col items-center md:items-start space-y-1">
                                    <p className="text-white/30 text-[10px] font-bold uppercase tracking-[0.2em]">
                                        &copy; {new Date().getFullYear()} Lexicon Language Center. All Rights Reserved.
                                    </p>
                                    <p className="text-white/10 text-[8px] font-bold uppercase tracking-[0.2em]">
                                        Developed by <a href="https://itman.my" target="_blank" rel="noopener noreferrer" className="hover:text-llc-yellow transition-colors">IT MAN TECHNOLOGIES</a>
                                    </p>
                                </div>
                                <div className="flex items-center space-x-8">
                                    <button onClick={() => setIsPrivacyOpen(true)} className="text-white/20 hover:text-white text-[10px] font-bold uppercase tracking-widest transition-colors">Privacy Policy</button>
                                    <button onClick={() => setIsTermsOpen(true)} className="text-white/20 hover:text-white text-[10px] font-bold uppercase tracking-widest transition-colors">Terms of Service</button>
                                </div>
                            </div>
                        </div>
                    </footer>
                </div>
            );
        };

        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(<App />);