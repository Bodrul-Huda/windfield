const { useState, useEffect, useRef } = React;
const useReveal = () => {
  useEffect(() => {
    const reveals = document.querySelectorAll('[class*="reveal"]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      {
        threshold: 0.1,
      },
    );
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
};
const Icon = ({ name, className, style }) => {
  useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }, [name]);
  return /*#__PURE__*/ React.createElement("i", {
    "data-lucide": name,
    className: className,
    style: style,
  });
};
const ConfettiCaps = () => {
  const [caps, setCaps] = useState([]);
  useEffect(() => {
    const newCaps = Array.from({
      length: 15,
    }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}vw`,
      animationDuration: `${Math.random() * 10 + 10}s`,
      // 10 to 20 seconds
      animationDelay: `${Math.random() * 15}s`,
      // stagger start times
      size: Math.random() * 15 + 15,
      // 15px to 30px
      opacity: Math.random() * 0.4 + 0.1, // 0.1 to 0.5 opacity
    }));
    setCaps(newCaps);
  }, []);
  return /*#__PURE__*/ React.createElement(
    "div",
    {
      className: "fixed inset-0 pointer-events-none overflow-hidden z-[1]",
    },
    caps.map((cap) =>
      /*#__PURE__*/ React.createElement(
        "div",
        {
          key: cap.id,
          className: "cap-drop text-llc-yellow",
          style: {
            left: cap.left,
            animationDuration: cap.animationDuration,
            animationDelay: cap.animationDelay,
            opacity: cap.opacity,
          },
        },
        /*#__PURE__*/ React.createElement(Icon, {
          name: "graduation-cap",
          style: {
            width: cap.size,
            height: cap.size,
          },
        }),
      ),
    ),
  );
};
const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const musicUrl =
    "https://lexiconlanguagecenter.edu.my/images/mp3/Imagine%20Dragons%20-%20Believer%20(Lyrics).mp3";
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const attemptPlay = () => {
      if (!audio.paused) return;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          ["click", "touchstart", "keydown"].forEach((e) =>
            window.removeEventListener(e, attemptPlay),
          );
        })
        .catch(() => {});
    };
    attemptPlay();
    ["click", "touchstart", "keydown"].forEach((e) => {
      window.addEventListener(e, attemptPlay);
    });
    return () => {
      ["click", "touchstart", "keydown"].forEach((e) => {
        window.removeEventListener(e, attemptPlay);
      });
    };
  }, []);
  const togglePlay = () => {
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play().catch(() => {});
    setIsPlaying(!isPlaying);
  };
  return /*#__PURE__*/ React.createElement(
    "div",
    {
      className:
        "fixed bottom-4 left-4 md:bottom-6 md:left-6 z-[100] flex items-center group bg-black/80 backdrop-blur-lg p-2 rounded-full border border-llc-yellow/30 shadow-2xl reveal-pop",
    },
    /*#__PURE__*/ React.createElement("audio", {
      ref: audioRef,
      src: musicUrl,
      loop: true,
      autoPlay: true,
    }),
    /*#__PURE__*/ React.createElement(
      "button",
      {
        onClick: togglePlay,
        className: `p-2 md:p-3 rounded-full transition-all transform hover:scale-110 flex items-center justify-center ${isPlaying ? "bg-llc-yellow text-black" : "bg-white/10 text-llc-yellow"}`,
      },
      /*#__PURE__*/ React.createElement(Icon, {
        name: isPlaying ? "music-4" : "play",
        className: `w-4 h-4 md:w-5 md:h-5 ${isPlaying ? "animate-spin-slow" : ""}`,
      }),
    ),
    /*#__PURE__*/ React.createElement(
      "div",
      {
        className: `overflow-hidden transition-all duration-500 flex flex-col justify-center ${isPlaying ? "w-24 md:w-32 ml-2 md:ml-3 opacity-100" : "w-0 opacity-0"}`,
      },
      /*#__PURE__*/ React.createElement(
        "span",
        {
          className:
            "text-[8px] md:text-[10px] text-llc-yellow font-black uppercase tracking-tighter leading-none",
        },
        "Now Playing",
      ),
      /*#__PURE__*/ React.createElement(
        "span",
        {
          className:
            "text-[7px] md:text-[9px] text-white/60 font-bold truncate",
        },
        "Imagine Dragons - Believer",
      ),
    ),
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
  return /*#__PURE__*/ React.createElement(
    "div",
    {
      className:
        "relative w-full max-w-5xl mx-auto overflow-hidden rounded-3xl md:rounded-[3rem] shadow-2xl group border-4 md:border-[10px] border-white reveal-jump",
    },
    /*#__PURE__*/ React.createElement(
      "div",
      {
        className:
          "flex transition-transform duration-1000 ease-in-out h-[250px] sm:h-[400px] md:h-[550px]",
        style: {
          transform: `translateX(-${currentIndex * 100}%)`,
        },
      },
      images.map((img, idx) =>
        /*#__PURE__*/ React.createElement(
          "div",
          {
            key: idx,
            className: "w-full flex-shrink-0 relative overflow-hidden",
          },
          /*#__PURE__*/ React.createElement("img", {
            src: img,
            alt: `Slide ${idx + 1}`,
            className:
              "w-full h-full object-cover transform hover:scale-105 transition-transform duration-[3s]",
          }),
          /*#__PURE__*/ React.createElement("div", {
            className:
              "absolute inset-0 bg-gradient-to-t from-black/50 to-transparent",
          }),
        ),
      ),
    ),
    /*#__PURE__*/ React.createElement(
      "button",
      {
        onClick: () =>
          setCurrentIndex((prev) =>
            prev === 0 ? images.length - 1 : prev - 1,
          ),
        className:
          "absolute left-2 md:left-6 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-llc-yellow hover:text-black text-white p-2 md:p-3 rounded-full backdrop-blur-md transition-all opacity-0 group-hover:opacity-100",
      },
      /*#__PURE__*/ React.createElement(Icon, {
        name: "chevron-left",
        className: "w-4 h-4 md:w-5 md:h-5",
      }),
    ),
    /*#__PURE__*/ React.createElement(
      "button",
      {
        onClick: () =>
          setCurrentIndex((prev) =>
            prev === images.length - 1 ? 0 : prev + 1,
          ),
        className:
          "absolute right-2 md:right-8 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-llc-yellow hover:text-black text-white p-2 md:p-3 rounded-full backdrop-blur-md transition-all opacity-0 group-hover:opacity-100",
      },
      /*#__PURE__*/ React.createElement(Icon, {
        name: "chevron-right",
        className: "w-4 h-4 md:w-5 md:h-5",
      }),
    ),
    /*#__PURE__*/ React.createElement(
      "div",
      {
        className:
          "absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 md:space-x-3",
      },
      images.map((_, idx) =>
        /*#__PURE__*/ React.createElement("button", {
          key: idx,
          onClick: () => setCurrentIndex(idx),
          className: `h-1.5 transition-all duration-300 rounded-full ${currentIndex === idx ? "w-8 md:w-10 bg-llc-yellow" : "w-2 bg-white/30 hover:bg-white"}`,
        }),
      ),
    ),
  );
};
const PolicyModal = ({ isOpen, onClose, title, content }) => {
  if (!isOpen) return null;
  return /*#__PURE__*/ React.createElement(
    "div",
    {
      className: "fixed inset-0 z-[300] flex items-center justify-center p-4",
    },
    /*#__PURE__*/ React.createElement("div", {
      className: "absolute inset-0 bg-black/90 backdrop-blur-md",
      onClick: onClose,
    }),
    /*#__PURE__*/ React.createElement(
      "div",
      {
        className: `relative bg-white w-full max-w-4xl max-h-[85vh] rounded-3xl md:rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden transition-all duration-500 ${isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"}`,
      },
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className:
            "p-6 md:p-8 border-b flex justify-between items-center bg-gray-50",
        },
        /*#__PURE__*/ React.createElement(
          "h3",
          {
            className:
              "text-2xl md:text-3xl font-black uppercase tracking-tighter italic text-gray-900",
          },
          title,
        ),
        /*#__PURE__*/ React.createElement(
          "button",
          {
            className: "text-gray-400 hover:text-black transition-colors p-2",
            onClick: onClose,
          },
          /*#__PURE__*/ React.createElement(Icon, {
            name: "x",
            className: "w-6 h-6 md:w-8 md:h-8",
          }),
        ),
      ),
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className:
            "p-6 md:p-10 overflow-y-auto text-gray-600 leading-relaxed space-y-6",
        },
        content,
      ),
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className: "p-6 md:p-8 border-t flex justify-end bg-gray-50",
        },
        /*#__PURE__*/ React.createElement(
          "button",
          {
            onClick: onClose,
            className:
              "bg-black text-white px-8 py-3 rounded-xl font-bold uppercase tracking-widest hover:bg-llc-yellow hover:text-black transition-all",
          },
          "Close",
        ),
      ),
    ),
  );
};
const SendAnimation = ({ status }) => {
  if (status === "idle") return null;
  const messages = {
    sending: "Departing for Windfield...",
    success: "Message Delivered!",
    error: "Landing Failed. Please try again.",
  };
  return /*#__PURE__*/ React.createElement(
    "div",
    {
      className:
        "fixed inset-0 z-[500] flex items-center justify-center pointer-events-auto",
    },
    /*#__PURE__*/ React.createElement("div", {
      className:
        "absolute inset-0 bg-black/80 backdrop-blur-2xl animate-in fade-in duration-500",
    }),
    /*#__PURE__*/ React.createElement(
      "div",
      {
        className: "relative flex flex-col items-center",
      },
      status === "sending" &&
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className:
              "relative w-32 h-32 md:w-48 md:h-48 flex items-center justify-center",
          },
          /*#__PURE__*/ React.createElement("div", {
            className:
              "absolute inset-0 border-4 border-llc-yellow/20 rounded-full animate-ping",
          }),
          /*#__PURE__*/ React.createElement("div", {
            className:
              "absolute inset-2 border-2 border-llc-yellow/40 rounded-full animate-spin-slow",
          }),
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className: "animate-bounce",
            },
            /*#__PURE__*/ React.createElement(Icon, {
              name: "send",
              className: "w-12 h-12 md:w-16 md:h-16 text-llc-yellow -rotate-45",
            }),
          ),
        ),
      status === "success" &&
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className:
              "bg-llc-yellow p-6 md:p-8 rounded-full shadow-[0_0_80px_rgba(255,215,0,0.4)] reveal-pop",
          },
          /*#__PURE__*/ React.createElement(Icon, {
            name: "check",
            className: "w-16 h-16 md:w-20 md:h-20 text-black stroke-[4px]",
          }),
        ),
      status === "error" &&
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className:
              "bg-red-500 p-6 md:p-8 rounded-full shadow-[0_0_80px_rgba(239,68,68,0.4)] reveal-pop",
          },
          /*#__PURE__*/ React.createElement(Icon, {
            name: "x",
            className: "w-16 h-16 md:w-20 md:h-20 text-white stroke-[4px]",
          }),
        ),
      /*#__PURE__*/ React.createElement(
        "h3",
        {
          className: `mt-8 md:mt-12 text-2xl md:text-5xl font-black uppercase tracking-tighter italic reveal-jump text-center px-4 ${status === "error" ? "text-red-400" : "text-llc-yellow"}`,
        },
        messages[status],
      ),
      status === "sending" &&
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className: "mt-6 flex flex-col items-center",
          },
          /*#__PURE__*/ React.createElement(
            "p",
            {
              className:
                "text-white/60 font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs animate-pulse",
            },
            "Engines Starting...",
          ),
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className:
                "w-48 h-1 bg-white/10 rounded-full mt-4 overflow-hidden",
            },
            /*#__PURE__*/ React.createElement("div", {
              className:
                "h-full bg-llc-yellow animate-[marquee_2s_linear_infinite]",
            }),
          ),
        ),
    ),
  );
};
const CountdownOverlay = ({ targetDate, onFinish }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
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
        hours: Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        ),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate, onFinish]);
  if (!isVisible) return null;
  const Unit = ({ value, label }) =>
    /*#__PURE__*/ React.createElement(
      "div",
      {
        className: "flex flex-col items-center",
      },
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className:
            "bg-black/40 backdrop-blur-md border border-llc-yellow/30 w-16 h-16 md:w-24 md:h-24 rounded-2xl flex items-center justify-center mb-2 shadow-[0_0_20px_rgba(255,215,0,0.1)] transition-all",
        },
        /*#__PURE__*/ React.createElement(
          "span",
          {
            className: "text-2xl md:text-5xl font-black text-llc-yellow italic",
          },
          value.toString().padStart(2, "0"),
        ),
      ),
      /*#__PURE__*/ React.createElement(
        "span",
        {
          className:
            "text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-white/40",
        },
        label,
      ),
    );
  return /*#__PURE__*/ React.createElement(
    "div",
    {
      className:
        "fixed inset-0 z-[600] flex items-center justify-center overflow-hidden animate-in fade-in duration-1000",
    },
    /*#__PURE__*/ React.createElement(
      "div",
      {
        className: "absolute inset-0 bg-[#050505]",
      },
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className: "absolute inset-0 opacity-20 hero-zoom",
        },
        /*#__PURE__*/ React.createElement("img", {
          src: "https://images.unsplash.com/photo-1523050335392-9ae824979603?auto=format&fit=crop&w=1950&q=80",
          className: "w-full h-full object-cover",
        }),
      ),
      /*#__PURE__*/ React.createElement("div", {
        className:
          "absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black",
      }),
      /*#__PURE__*/ React.createElement("div", {
        className:
          "absolute top-0 -left-4 w-96 h-96 bg-llc-yellow/10 rounded-full mix-blend-screen filter blur-3xl animate-blob",
      }),
      /*#__PURE__*/ React.createElement("div", {
        className:
          "absolute bottom-0 -right-4 w-96 h-96 bg-blue-500/5 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000",
      }),
    ),
    /*#__PURE__*/ React.createElement(
      "div",
      {
        className: "relative z-10 text-center px-4 max-w-4xl",
      },
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className: "flex justify-center mb-8 md:mb-12 animate-bounce",
        },
        /*#__PURE__*/ React.createElement("img", {
          src: "https://lexiconlanguagecenter.edu.my/images/logo/Windfield_logo.png",
          className:
            "h-32 md:h-48 w-auto filter drop-shadow-[0_0_25px_rgba(255,215,0,0.4)]",
        }),
      ),
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className:
            "inline-block px-4 py-1.5 border border-llc-yellow/30 rounded-full mb-6 bg-llc-yellow/5 backdrop-blur-md",
        },
        /*#__PURE__*/ React.createElement(
          "h2",
          {
            className:
              "text-llc-yellow font-bold tracking-[0.4em] uppercase text-[10px] md:text-xs animate-pulse",
          },
          "Launching Very Soon",
        ),
      ),
      /*#__PURE__*/ React.createElement(
        "h1",
        {
          className:
            "text-3xl md:text-7xl font-black text-white mb-10 md:mb-16 tracking-tighter uppercase italic leading-tight",
        },
        "THE NEW ",
        /*#__PURE__*/ React.createElement(
          "span",
          {
            className: "text-llc-yellow",
          },
          "WINDFIELD",
        ),
        " ",
        /*#__PURE__*/ React.createElement("br", {
          className: "hidden md:block",
        }),
        " EXPERIENCE IS ARRIVING",
      ),
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className:
            "flex justify-center space-x-4 md:space-x-8 mb-12 md:mb-20",
        },
        /*#__PURE__*/ React.createElement(Unit, {
          value: timeLeft.days,
          label: "Days",
        }),
        /*#__PURE__*/ React.createElement(Unit, {
          value: timeLeft.hours,
          label: "Hours",
        }),
        /*#__PURE__*/ React.createElement(Unit, {
          value: timeLeft.minutes,
          label: "Mins",
        }),
        /*#__PURE__*/ React.createElement(Unit, {
          value: timeLeft.seconds,
          label: "Secs",
        }),
      ),
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className: "flex flex-col items-center space-y-6",
        },
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className:
              "flex items-center space-x-3 text-white/40 text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] bg-white/5 py-3 px-6 rounded-full border border-white/10",
          },
          /*#__PURE__*/ React.createElement(Icon, {
            name: "clock",
            className: "w-4 h-4 md:w-5 md:h-5 text-llc-yellow",
          }),
          /*#__PURE__*/ React.createElement(
            "span",
            null,
            "Official Reveal: April 30, 03:00 PM",
          ),
        ),
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className: "flex flex-col items-center space-y-2 mt-4 opacity-40",
          },
          /*#__PURE__*/ React.createElement(
            "p",
            {
              className:
                "text-[8px] font-bold uppercase tracking-[0.3em] text-white/50",
            },
            "Developed by ",
            /*#__PURE__*/ React.createElement(
              "a",
              {
                href: "https://itman.my",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "text-llc-yellow hover:underline transition-all",
              },
              "IT MAN TECHNOLOGIES",
            ),
          ),
        ),
      ),
    ),
  );
};
const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAgentModalOpen, setIsAgentModalOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [sendStatus, setSendStatus] = useState("idle");
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [isChangingWord, setIsChangingWord] = useState(false);
  useReveal();
  const cycleWords = ["GLOBAL POTENTIAL", "FUTURE", "CAREER", "SUCCESS"];
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(scroll);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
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
  const logoUrl =
    "https://lexiconlanguagecenter.edu.my/images/logo/Windfield_logo.png";
  const navLinks = [
    {
      name: "Home",
      href: "#",
    },
    {
      name: "About",
      href: "#about",
    },
    {
      name: "Facilities",
      href: "#facilities",
    },
    {
      name: "Courses",
      href: "#courses",
    },
    {
      name: "Admission",
      href: "#admission",
    },
    {
      name: "Partnership",
      href: "#partnership",
    },
    {
      name: "Living",
      href: "#accommodation",
    },
    {
      name: "Team",
      href: "#team",
    },
    {
      name: "Contact",
      href: "#contact",
    },
  ];
  const accommodationImages = [
    "/images/Holiday%20Villa/AC1.png",
    "/images/Holiday%20Villa/AC2.png",
    "/images/Holiday%20Villa/AC3.png",
    "/images/Holiday%20Villa/AC4.png",
    "/images/Holiday%20Villa/AC5.png",
  ];
  const OrgMember = ({ name, role, phone, photo, delay = "" }) =>
    /*#__PURE__*/ React.createElement(
      "div",
      {
        className: `flex flex-col items-center text-center bg-gray-50/90 backdrop-blur-sm rounded-xl shadow-md p-4 w-44 md:w-52 mx-auto border-t-4 border-llc-yellow hover:scale-105 transition-all duration-300 cursor-pointer reveal-pop ${delay}`,
      },
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className:
            "w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden bg-white border border-gray-100 shadow-sm flex items-center justify-center mb-2",
        },
        photo
          ? /*#__PURE__*/ React.createElement("img", {
              src: photo,
              alt: name,
              className: "w-full h-full object-cover",
            })
          : /*#__PURE__*/ React.createElement(Icon, {
              name: "user",
              className: "w-5 h-5 md:w-6 md:h-6 text-gray-400",
            }),
      ),
      /*#__PURE__*/ React.createElement(
        "div",
        null,
        /*#__PURE__*/ React.createElement(
          "h4",
          {
            className:
              "font-bold text-gray-900 text-xs md:text-sm leading-tight mb-1",
          },
          name,
        ),
        /*#__PURE__*/ React.createElement(
          "p",
          {
            className:
              "text-[8px] md:text-[9px] uppercase tracking-wider font-black text-yellow-600",
          },
          role,
        ),
        phone &&
          /*#__PURE__*/ React.createElement(
            "p",
            {
              className: "text-[8px] font-bold text-gray-500 mt-1",
            },
            phone,
          ),
      ),
    );
  const GalleryItem = ({ src, title, description, delay = "" }) =>
    /*#__PURE__*/ React.createElement(
      "div",
      {
        className: `group relative overflow-hidden rounded-3xl md:rounded-[2rem] bg-black aspect-video cursor-pointer reveal-pop ${delay}`,
      },
      /*#__PURE__*/ React.createElement("img", {
        src: src,
        alt: title,
        className:
          "w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700",
      }),
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className:
            "absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 md:p-6 text-left",
        },
        /*#__PURE__*/ React.createElement(
          "h4",
          {
            className:
              "text-llc-yellow font-black text-base md:text-lg mb-1 uppercase tracking-tighter",
          },
          title,
        ),
        /*#__PURE__*/ React.createElement(
          "p",
          {
            className:
              "text-white/80 text-[8px] md:text-[10px] font-medium uppercase tracking-widest",
          },
          description,
        ),
      ),
    );
  return /*#__PURE__*/ React.createElement(
    "div",
    {
      className:
        "min-h-screen bg-white text-gray-900 overflow-x-hidden relative",
    },
    /*#__PURE__*/ React.createElement(ConfettiCaps, null),
    /*#__PURE__*/ React.createElement(SendAnimation, {
      status: sendStatus,
    }),
    /*#__PURE__*/ React.createElement(PolicyModal, {
      isOpen: isPrivacyOpen,
      onClose: () => setIsPrivacyOpen(false),
      title: "Privacy Policy",
      content: /*#__PURE__*/ React.createElement(
        "div",
        {
          className: "space-y-6",
        },
        /*#__PURE__*/ React.createElement(
          "section",
          null,
          /*#__PURE__*/ React.createElement(
            "h4",
            {
              className:
                "text-xl font-black text-gray-900 mb-2 uppercase italic",
            },
            "1. INTRODUCTION",
          ),
          /*#__PURE__*/ React.createElement(
            "p",
            null,
            'Windfield International Language Center ("we", "us", or "our") is committed to protecting your personal data in accordance with the ',
            /*#__PURE__*/ React.createElement(
              "strong",
              null,
              "Personal Data Protection Act 2010 (PDPA)",
            ),
            " of Malaysia.",
          ),
        ),
        /*#__PURE__*/ React.createElement(
          "section",
          null,
          /*#__PURE__*/ React.createElement(
            "h4",
            {
              className:
                "text-xl font-black text-gray-900 mb-2 uppercase italic",
            },
            "2. COLLECTION OF PERSONAL DATA",
          ),
          /*#__PURE__*/ React.createElement(
            "p",
            null,
            "We may collect personal data such as your name, passport/NRIC number, contact details, academic history, and financial information when you inquire or register for our courses.",
          ),
        ),
        /*#__PURE__*/ React.createElement(
          "section",
          null,
          /*#__PURE__*/ React.createElement(
            "h4",
            {
              className:
                "text-xl font-black text-gray-900 mb-2 uppercase italic",
            },
            "3. PURPOSE OF COLLECTION",
          ),
          /*#__PURE__*/ React.createElement(
            "p",
            null,
            "Your data is collected to process your enrollment, manage visa applications with EMGS, provide academic services, and communicate updates or promotional offers related to our center.",
          ),
        ),
        /*#__PURE__*/ React.createElement(
          "section",
          null,
          /*#__PURE__*/ React.createElement(
            "h4",
            {
              className:
                "text-xl font-black text-gray-900 mb-2 uppercase italic",
            },
            "4. DISCLOSURE TO THIRD PARTIES",
          ),
          /*#__PURE__*/ React.createElement(
            "p",
            null,
            "We may share your data with government authorities (EMGS, Immigration), academic partners, and service providers solely for the purposes mentioned above.",
          ),
        ),
        /*#__PURE__*/ React.createElement(
          "section",
          null,
          /*#__PURE__*/ React.createElement(
            "h4",
            {
              className:
                "text-xl font-black text-gray-900 mb-2 uppercase italic",
            },
            "5. DATA SECURITY & RETENTION",
          ),
          /*#__PURE__*/ React.createElement(
            "p",
            null,
            "We implement strict security measures to protect your data. Data is retained only as long as necessary to fulfill legal and academic requirements.",
          ),
        ),
        /*#__PURE__*/ React.createElement(
          "section",
          null,
          /*#__PURE__*/ React.createElement(
            "h4",
            {
              className:
                "text-xl font-black text-gray-900 mb-2 uppercase italic",
            },
            "6. YOUR RIGHTS",
          ),
          /*#__PURE__*/ React.createElement(
            "p",
            null,
            "You have the right to access, correct, or withdraw consent for the use of your personal data by contacting our administration office at ",
            /*#__PURE__*/ React.createElement(
              "strong",
              null,
              "admin@windfieldlanguagecenter.edu.my",
            ),
            ".",
          ),
        ),
      ),
    }),
    /*#__PURE__*/ React.createElement(PolicyModal, {
      isOpen: isTermsOpen,
      onClose: () => setIsTermsOpen(false),
      title: "Terms of Service",
      content: /*#__PURE__*/ React.createElement(
        "div",
        {
          className: "space-y-6",
        },
        /*#__PURE__*/ React.createElement(
          "section",
          null,
          /*#__PURE__*/ React.createElement(
            "h4",
            {
              className:
                "text-xl font-black text-gray-900 mb-2 uppercase italic",
            },
            "1. ACCEPTANCE OF TERMS",
          ),
          /*#__PURE__*/ React.createElement(
            "p",
            null,
            "By accessing this website or enrolling in our courses, you agree to comply with these Terms of Service and all applicable Malaysian laws and regulations.",
          ),
        ),
        /*#__PURE__*/ React.createElement(
          "section",
          null,
          /*#__PURE__*/ React.createElement(
            "h4",
            {
              className:
                "text-xl font-black text-gray-900 mb-2 uppercase italic",
            },
            "2. ENROLLMENT & FEES",
          ),
          /*#__PURE__*/ React.createElement(
            "p",
            null,
            "All fees must be paid according to the provided schedule. Enrollment is only confirmed once initial registration fees are received and academic documents are verified.",
          ),
        ),
        /*#__PURE__*/ React.createElement(
          "section",
          null,
          /*#__PURE__*/ React.createElement(
            "h4",
            {
              className:
                "text-xl font-black text-gray-900 mb-2 uppercase italic",
            },
            "3. VISA & IMMIGRATION",
          ),
          /*#__PURE__*/ React.createElement(
            "p",
            null,
            "International students are responsible for maintaining valid visa status. We assist with EMGS applications but are not liable for rejections by immigration authorities due to student non-compliance.",
          ),
        ),
        /*#__PURE__*/ React.createElement(
          "section",
          null,
          /*#__PURE__*/ React.createElement(
            "h4",
            {
              className:
                "text-xl font-black text-gray-900 mb-2 uppercase italic",
            },
            "4. ATTENDANCE & CONDUCT",
          ),
          /*#__PURE__*/ React.createElement(
            "p",
            null,
            "Students must maintain a minimum attendance of 80% as per Malaysian immigration requirements. Disruptive behavior may result in disciplinary action or termination of enrollment.",
          ),
        ),
        /*#__PURE__*/ React.createElement(
          "section",
          null,
          /*#__PURE__*/ React.createElement(
            "h4",
            {
              className:
                "text-xl font-black text-gray-900 mb-2 uppercase italic",
            },
            "5. REFUND POLICY",
          ),
          /*#__PURE__*/ React.createElement(
            "p",
            null,
            "Registration fees are generally non-refundable. Balance payments (Medical, Visa, Insurance) may be refundable if applications are rejected by authorities, subject to our refund processing rules.",
          ),
        ),
        /*#__PURE__*/ React.createElement(
          "section",
          null,
          /*#__PURE__*/ React.createElement(
            "h4",
            {
              className:
                "text-xl font-black text-gray-900 mb-2 uppercase italic",
            },
            "6. GOVERNING LAW",
          ),
          /*#__PURE__*/ React.createElement(
            "p",
            null,
            "These terms are governed by the laws of Malaysia, and any disputes shall be resolved in the courts of Kuala Lumpur.",
          ),
        ),
      ),
    }),
    /*#__PURE__*/ React.createElement("div", {
      className:
        "fixed top-0 left-0 h-1 bg-llc-yellow z-[300] transition-all duration-75 ease-out shadow-[0_0_10px_#FFD700]",
      style: {
        width: `${scrollProgress * 100}%`,
      },
    }),
    /*#__PURE__*/ React.createElement(MusicPlayer, null),
    /*#__PURE__*/ React.createElement(
      "nav",
      {
        className: `fixed w-full z-[100] transition-all duration-500 ${scrolled ? "bg-white/95 backdrop-blur-xl shadow-lg py-2" : "bg-transparent py-4"}`,
      },
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className:
            "max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center",
        },
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className: `flex items-center space-x-2 group cursor-pointer reveal-left transition-all duration-500 ${scrolled ? "scale-90" : "scale-100"}`,
          },
          /*#__PURE__*/ React.createElement("img", {
            src: logoUrl,
            alt: "LLC Logo",
            className:
              "h-20 sm:h-24 md:h-28 w-auto transition-transform duration-500 group-hover:scale-110",
          }),
        ),
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className: "hidden lg:flex space-x-4 xl:space-x-6 reveal-right",
          },
          navLinks.map((link) =>
            /*#__PURE__*/ React.createElement(
              "a",
              {
                key: link.name,
                href: link.href,
                className: `font-bold text-[8px] xl:text-[10px] uppercase tracking-[0.1em] xl:tracking-[0.2em] transition-all hover:text-llc-yellow relative group ${scrolled ? "text-gray-700" : "text-white"}`,
              },
              link.name,
              /*#__PURE__*/ React.createElement("span", {
                className:
                  "absolute -bottom-1 left-0 w-0 h-0.5 bg-llc-yellow transition-all group-hover:w-full rounded-full",
              }),
            ),
          ),
        ),
        /*#__PURE__*/ React.createElement(
          "button",
          {
            className: `lg:hidden p-2 rounded-xl backdrop-blur-md transition-all ${scrolled ? "bg-gray-100 text-black" : "bg-black/40 text-white border border-white/20"}`,
            onClick: () => setIsMenuOpen(!isMenuOpen),
          },
          /*#__PURE__*/ React.createElement(Icon, {
            name: isMenuOpen ? "x" : "menu",
            className: "w-6 h-6 sm:w-7 sm:h-7",
          }),
        ),
      ),
    ),
    /*#__PURE__*/ React.createElement(
      "div",
      {
        className: `lg:hidden fixed inset-0 bg-black/95 backdrop-blur-3xl z-[110] flex flex-col items-center justify-center space-y-6 transition-all duration-500 ${isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"}`,
      },
      /*#__PURE__*/ React.createElement(
        "button",
        {
          className: "absolute top-6 right-6 text-white",
          onClick: () => setIsMenuOpen(false),
        },
        /*#__PURE__*/ React.createElement(Icon, {
          name: "x",
          className: "w-8 h-8",
        }),
      ),
      /*#__PURE__*/ React.createElement("img", {
        src: logoUrl,
        alt: "Logo",
        className: "h-28 sm:h-36 w-auto mb-6",
      }),
      navLinks.map((link, i) =>
        /*#__PURE__*/ React.createElement(
          "a",
          {
            key: link.name,
            href: link.href,
            className:
              "text-white text-2xl sm:text-3xl font-black uppercase tracking-tighter hover:text-llc-yellow",
            onClick: () => setIsMenuOpen(false),
          },
          link.name,
        ),
      ),
    ),
    /*#__PURE__*/ React.createElement(
      "div",
      {
        className: `fixed inset-0 z-[200] flex items-center justify-center p-4 transition-all duration-500 ${isAgentModalOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`,
      },
      /*#__PURE__*/ React.createElement("div", {
        className: "absolute inset-0 bg-black/80 backdrop-blur-md",
        onClick: () => setIsAgentModalOpen(false),
      }),
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className: `relative bg-white w-full max-w-2xl rounded-3xl md:rounded-[2.5rem] p-6 md:p-10 shadow-2xl transition-transform duration-500 ${isAgentModalOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-10"}`,
        },
        /*#__PURE__*/ React.createElement(
          "button",
          {
            className:
              "absolute top-6 right-6 text-gray-400 hover:text-black transition-colors",
            onClick: () => setIsAgentModalOpen(false),
          },
          /*#__PURE__*/ React.createElement(Icon, {
            name: "x",
            className: "w-6 h-6 md:w-8 md:h-8",
          }),
        ),
        /*#__PURE__*/ React.createElement(
          "h3",
          {
            className:
              "text-2xl md:text-3xl font-black uppercase mb-2 tracking-tighter italic",
          },
          "Partner Registration",
        ),
        /*#__PURE__*/ React.createElement(
          "p",
          {
            className:
              "text-gray-500 font-medium mb-6 md:mb-8 text-sm md:text-base",
          },
          "Join our global network of education agents. Fill out the form below and our team will get back to you.",
        ),
        /*#__PURE__*/ React.createElement(
          "form",
          {
            onSubmit: async (e) => {
              e.preventDefault();
              setSendStatus("sending");
              const formData = new FormData(e.target);
              try {
                const res = await fetch("send_agent_email.php", {
                  method: "POST",
                  body: formData,
                });
                if (res.ok) {
                  setSendStatus("success");
                  e.target.reset();
                  setTimeout(() => {
                    setSendStatus("idle");
                    setIsAgentModalOpen(false);
                  }, 2500);
                } else {
                  setSendStatus("error");
                  setTimeout(() => setSendStatus("idle"), 3000);
                }
              } catch (err) {
                setSendStatus("error");
                setTimeout(() => setSendStatus("idle"), 3000);
              }
            },
            className: "space-y-4",
          },
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className: "grid grid-cols-1 md:grid-cols-2 gap-4",
            },
            /*#__PURE__*/ React.createElement("input", {
              type: "text",
              name: "agency_name",
              required: true,
              placeholder: "AGENCY NAME",
              className:
                "w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl font-black text-[10px] md:text-xs text-gray-900 focus:border-llc-yellow outline-none transition-colors",
            }),
            /*#__PURE__*/ React.createElement("input", {
              type: "text",
              name: "contact_person",
              required: true,
              placeholder: "CONTACT PERSON",
              className:
                "w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl font-black text-[10px] md:text-xs text-gray-900 focus:border-llc-yellow outline-none transition-colors",
            }),
          ),
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className: "grid grid-cols-1 md:grid-cols-2 gap-4",
            },
            /*#__PURE__*/ React.createElement("input", {
              type: "email",
              name: "email",
              required: true,
              placeholder: "EMAIL ADDRESS",
              className:
                "w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl font-black text-[10px] md:text-xs text-gray-900 focus:border-llc-yellow outline-none transition-colors",
            }),
            /*#__PURE__*/ React.createElement("input", {
              type: "tel",
              name: "phone",
              required: true,
              placeholder: "PHONE NUMBER",
              className:
                "w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl font-black text-[10px] md:text-xs text-gray-900 focus:border-llc-yellow outline-none transition-colors",
            }),
          ),
          /*#__PURE__*/ React.createElement("input", {
            type: "text",
            name: "country",
            required: true,
            placeholder: "COUNTRY OF OPERATION",
            className:
              "w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl font-black text-[10px] md:text-xs text-gray-900 focus:border-llc-yellow outline-none transition-colors",
          }),
          /*#__PURE__*/ React.createElement("textarea", {
            name: "message",
            required: true,
            placeholder: "TELL US ABOUT YOUR AGENCY...",
            className:
              "w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl font-black text-[10px] md:text-xs text-gray-900 focus:border-llc-yellow outline-none transition-colors",
            rows: "3",
          }),
          /*#__PURE__*/ React.createElement(
            "button",
            {
              type: "submit",
              className:
                "w-full bg-llc-yellow text-black py-4 rounded-xl font-black uppercase tracking-[0.1em] text-sm hover:bg-black hover:text-white transition-all shadow-lg mt-2",
            },
            "SUBMIT APPLICATION",
          ),
        ),
      ),
    ),
    /*#__PURE__*/ React.createElement(
      "section",
      {
        id: "home",
        className:
          "relative min-h-[100svh] flex items-center justify-center bg-gray-900 text-white overflow-hidden pt-20 pb-10",
      },
      /*#__PURE__*/ React.createElement("div", {
        className:
          "absolute top-0 -left-4 w-72 h-72 bg-llc-yellow rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob",
      }),
      /*#__PURE__*/ React.createElement("div", {
        className:
          "absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000",
      }),
      /*#__PURE__*/ React.createElement("div", {
        className:
          "absolute -bottom-8 left-20 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-blob animation-delay-4000",
      }),
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className: "absolute inset-0 z-0 opacity-50",
        },
        /*#__PURE__*/ React.createElement("img", {
          src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1950&q=80",
          alt: "Students",
          className: "w-full h-full object-cover hero-zoom",
        }),
      ),
      /*#__PURE__*/ React.createElement("div", {
        className:
          "absolute inset-0 bg-gradient-to-b from-gray-900/50 via-gray-900/20 to-gray-900 z-0",
      }),
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className: "relative z-10 w-full max-w-5xl px-4 sm:px-6 text-center",
        },
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className:
              "inline-block px-4 py-1.5 sm:px-5 sm:py-1.5 border border-llc-yellow/30 rounded-full mb-4 sm:mb-6 bg-llc-yellow/5 backdrop-blur-md reveal-pop",
          },
          /*#__PURE__*/ React.createElement(
            "h2",
            {
              className:
                "text-llc-yellow font-bold tracking-[0.2em] sm:tracking-[0.4em] uppercase text-[8px] sm:text-[10px] md:text-xs",
            },
            "Language For Life",
          ),
        ),
        /*#__PURE__*/ React.createElement(
          "h1",
          {
            className:
              "text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-6 sm:mb-8 leading-[1.1] tracking-tighter reveal-jump break-words",
          },
          "UNLOCK YOUR ",
          /*#__PURE__*/ React.createElement("br", {
            className: "hidden sm:block",
          }),
          /*#__PURE__*/ React.createElement(
            "span",
            {
              className: `text-llc-yellow relative inline-block text-cycle ${isChangingWord ? "hidden-up" : "visible"}`,
            },
            cycleWords[wordIndex],
          ),
        ),
        /*#__PURE__*/ React.createElement(
          "p",
          {
            className:
              "text-sm sm:text-lg md:text-2xl mb-8 sm:mb-12 text-gray-200 max-w-3xl mx-auto font-light leading-relaxed reveal delay-200 px-2",
          },
          "Leading provider for high-quality English courses and Malaysian preparatory programs in the heart of Kuala Lumpur.",
        ),
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className:
              "flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 reveal-jump delay-300 w-full sm:w-auto px-4 sm:px-0",
          },
          /*#__PURE__*/ React.createElement(
            "a",
            {
              href: "#courses",
              className:
                "bg-llc-yellow text-black px-6 py-4 sm:px-10 rounded-full font-black text-sm sm:text-md hover:bg-white transition-all shadow-xl flex items-center justify-center group w-full sm:w-auto text-center",
            },
            "EXPLORE COURSES ",
            /*#__PURE__*/ React.createElement(Icon, {
              name: "arrow-up-right",
              className:
                "ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform",
            }),
          ),
          /*#__PURE__*/ React.createElement(
            "a",
            {
              href: "#contact",
              className:
                "backdrop-blur-md border-2 border-white/30 text-white px-6 py-4 sm:px-10 rounded-full font-black text-sm sm:text-md hover:bg-white hover:text-black transition-all w-full sm:w-auto text-center",
            },
            "GET IN TOUCH",
          ),
        ),
      ),
    ),
    /*#__PURE__*/ React.createElement(
      "div",
      {
        className:
          "bg-llc-yellow text-black py-4 md:py-6 overflow-hidden relative border-y-4 border-black z-20",
      },
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className:
            "marquee-content flex items-center space-x-8 text-xl md:text-3xl font-black uppercase tracking-[0.2em] italic",
        },
        [...Array(2)].map((_, i) =>
          /*#__PURE__*/ React.createElement(
            "div",
            {
              key: i,
              className: "flex items-center space-x-8 whitespace-nowrap px-4",
            },
            /*#__PURE__*/ React.createElement(
              "span",
              null,
              "LANGUAGE FOR LIFE",
            ),
            /*#__PURE__*/ React.createElement(Icon, {
              name: "star",
              className: "w-6 h-6 md:w-8 md:h-8 fill-black",
            }),
            /*#__PURE__*/ React.createElement("span", null, "LEARN"),
            /*#__PURE__*/ React.createElement(Icon, {
              name: "star",
              className: "w-6 h-6 md:w-8 md:h-8 fill-black",
            }),
            /*#__PURE__*/ React.createElement("span", null, "GROW"),
            /*#__PURE__*/ React.createElement(Icon, {
              name: "star",
              className: "w-6 h-6 md:w-8 md:h-8 fill-black",
            }),
            /*#__PURE__*/ React.createElement("span", null, "EXCEL"),
            /*#__PURE__*/ React.createElement(Icon, {
              name: "star",
              className: "w-6 h-6 md:w-8 md:h-8 fill-black",
            }),
            /*#__PURE__*/ React.createElement("span", null, "ACHIEVE"),
            /*#__PURE__*/ React.createElement(Icon, {
              name: "star",
              className: "w-6 h-6 md:w-8 md:h-8 fill-black",
            }),
          ),
        ),
      ),
    ),
    /*#__PURE__*/ React.createElement(
      "section",
      {
        id: "about",
        className: "py-16 md:py-24 bg-white",
      },
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className:
            "max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 md:gap-20 items-center",
        },
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className: "reveal-left",
          },
          /*#__PURE__*/ React.createElement(
            "h3",
            {
              className:
                "text-llc-yellow font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[8px] sm:text-[10px] mb-3 sm:mb-4",
            },
            "Company Overview",
          ),
          /*#__PURE__*/ React.createElement(
            "h2",
            {
              className:
                "text-3xl sm:text-4xl md:text-6xl font-black text-gray-900 mb-6 md:mb-8 tracking-tighter leading-tight uppercase",
            },
            "The trusted name ",
            /*#__PURE__*/ React.createElement("br", {
              className: "hidden sm:block",
            }),
            "in education.",
          ),
          /*#__PURE__*/ React.createElement(
            "p",
            {
              className:
                "text-gray-500 mb-8 md:mb-10 text-base sm:text-lg leading-relaxed font-light italic",
            },
            "Windfield International Language Center is a trusted education provider known for academic excellence. We serve local and global students in the heart of Kuala Lumpur.",
          ),
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className: "grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6",
            },
            /*#__PURE__*/ React.createElement(
              "div",
              {
                className:
                  "bg-gray-50 p-5 sm:p-6 rounded-2xl border-t-4 border-llc-yellow reveal-pop",
              },
              /*#__PURE__*/ React.createElement(
                "div",
                {
                  className: "text-2xl sm:text-3xl font-black mb-1",
                },
                "150+",
              ),
              /*#__PURE__*/ React.createElement(
                "div",
                {
                  className:
                    "text-[8px] sm:text-[9px] uppercase font-bold text-gray-400",
                },
                "Target 2025 Students",
              ),
            ),
            /*#__PURE__*/ React.createElement(
              "div",
              {
                className:
                  "bg-gray-50 p-5 sm:p-6 rounded-2xl border-t-4 border-llc-yellow reveal-pop delay-100",
              },
              /*#__PURE__*/ React.createElement(
                "div",
                {
                  className: "text-2xl sm:text-3xl font-black mb-1",
                },
                "1000",
              ),
              /*#__PURE__*/ React.createElement(
                "div",
                {
                  className:
                    "text-[8px] sm:text-[9px] uppercase font-bold text-gray-400",
                },
                "Target 2030 Students",
              ),
            ),
          ),
        ),
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className: "space-y-6 reveal-right",
          },
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className:
                "bg-gray-900 p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] text-white shadow-xl hover:-translate-y-2 transition-transform duration-500",
            },
            /*#__PURE__*/ React.createElement(
              "h4",
              {
                className:
                  "text-lg md:text-xl font-black mb-3 md:mb-4 uppercase tracking-tighter flex items-center text-llc-yellow italic",
              },
              /*#__PURE__*/ React.createElement(Icon, {
                name: "eye",
                className: "w-4 h-4 md:w-5 md:h-5 mr-2 md:mr-3",
              }),
              " OUR VISION",
            ),
            /*#__PURE__*/ React.createElement(
              "p",
              {
                className:
                  "text-gray-400 text-base md:text-lg italic font-light leading-relaxed",
              },
              '"To be recognised as an outstanding school totally committed to the education and well-being of its students."',
            ),
          ),
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className:
                "bg-llc-yellow p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] text-black shadow-xl hover:-translate-y-2 transition-transform duration-500",
            },
            /*#__PURE__*/ React.createElement(
              "h4",
              {
                className:
                  "text-lg md:text-xl font-black mb-3 md:mb-4 uppercase tracking-tighter flex items-center italic",
              },
              /*#__PURE__*/ React.createElement(Icon, {
                name: "rocket",
                className: "w-4 h-4 md:w-5 md:h-5 mr-2 md:mr-3",
              }),
              " OUR MISSION",
            ),
            /*#__PURE__*/ React.createElement(
              "p",
              {
                className:
                  "text-black/70 text-base md:text-lg italic font-bold leading-relaxed",
              },
              '"Developing language and communication skills within a well-nurtured student-centered environment."',
            ),
          ),
        ),
      ),
    ),
    /*#__PURE__*/ React.createElement(
      "section",
      {
        id: "facilities",
        className: "py-16 md:py-24 bg-gray-50 text-center",
      },
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className: "max-w-7xl mx-auto px-4 sm:px-6",
        },
        /*#__PURE__*/ React.createElement(
          "h2",
          {
            className:
              "text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 reveal-pop",
          },
          "OUR FACILITIES",
        ),
        /*#__PURE__*/ React.createElement("div", {
          className:
            "w-12 sm:w-16 h-1 bg-llc-yellow mx-auto rounded-full mb-10 md:mb-16",
        }),
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className:
              "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8",
          },
          /*#__PURE__*/ React.createElement(GalleryItem, {
            src: "https://lexiconlanguagecenter.edu.my/images/Class/RC1.png",
            title: "Reception",
            description: "Modern Welcoming Lobby",
          }),
          /*#__PURE__*/ React.createElement(GalleryItem, {
            src: "https://lexiconlanguagecenter.edu.my/images/Class/C1.png",
            title: "Classroom 1",
            description: "High-Tech Setup",
            delay: "delay-100",
          }),
          /*#__PURE__*/ React.createElement(GalleryItem, {
            src: "https://lexiconlanguagecenter.edu.my/images/Class/C2.png",
            title: "Classroom 2",
            description: "Collaborative Space",
            delay: "delay-200",
          }),
        ),
      ),
    ),
    /*#__PURE__*/ React.createElement(
      "section",
      {
        id: "courses",
        className:
          "relative py-16 md:py-24 bg-gray-900 text-white text-center border-t border-white/10 overflow-hidden",
      },
      /*#__PURE__*/ React.createElement("div", {
        className:
          "absolute top-1/2 left-0 w-96 h-96 bg-llc-yellow/10 rounded-full mix-blend-overlay filter blur-3xl animate-blob",
      }),
      /*#__PURE__*/ React.createElement("div", {
        className:
          "absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000",
      }),
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6",
        },
        /*#__PURE__*/ React.createElement(
          "h2",
          {
            className:
              "text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 reveal-pop",
          },
          "OUR COURSES",
        ),
        /*#__PURE__*/ React.createElement("div", {
          className:
            "w-12 sm:w-16 h-1 bg-llc-yellow mx-auto rounded-full mb-10 md:mb-16",
        }),
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className:
              "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 text-left",
          },
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className:
                "hover-glow-card bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl hover:-translate-y-2 transition-transform reveal-left z-10 bg-clip-padding",
            },
            /*#__PURE__*/ React.createElement(
              "div",
              {
                className:
                  "bg-llc-yellow text-black px-4 py-1.5 rounded-full inline-block font-black text-[10px] uppercase tracking-widest mb-6",
              },
              "English",
            ),
            /*#__PURE__*/ React.createElement(
              "h3",
              {
                className:
                  "text-2xl md:text-4xl font-black mb-4 uppercase italic",
              },
              "Intensive English",
            ),
            /*#__PURE__*/ React.createElement(
              "p",
              {
                className: "text-gray-400 font-light leading-relaxed mb-8",
              },
              "Comprehensive English language training designed to rapidly improve your reading, writing, listening, and speaking skills for academic and professional success.",
            ),
            /*#__PURE__*/ React.createElement(
              "a",
              {
                href: "#admission",
                className:
                  "text-llc-yellow font-bold uppercase tracking-wider text-sm flex items-center hover:text-white transition-colors group",
              },
              "Enroll Now ",
              /*#__PURE__*/ React.createElement(Icon, {
                name: "arrow-right",
                className:
                  "ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform",
              }),
            ),
          ),
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className:
                "hover-glow-card bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl hover:-translate-y-2 transition-transform reveal-right delay-100 z-10 bg-clip-padding",
            },
            /*#__PURE__*/ React.createElement(
              "div",
              {
                className:
                  "bg-white text-black px-4 py-1.5 rounded-full inline-block font-black text-[10px] uppercase tracking-widest mb-6",
              },
              "Language",
            ),
            /*#__PURE__*/ React.createElement(
              "h3",
              {
                className:
                  "text-2xl md:text-4xl font-black mb-4 uppercase italic",
              },
              "Mandarin",
            ),
            /*#__PURE__*/ React.createElement(
              "p",
              {
                className: "text-gray-400 font-light leading-relaxed mb-8",
              },
              "Build practical Mandarin communication skills through structured lessons in speaking, listening, reading, and writing for everyday and professional use.",
            ),
            /*#__PURE__*/ React.createElement(
              "a",
              {
                href: "#admission",
                className:
                  "text-llc-yellow font-bold uppercase tracking-wider text-sm flex items-center hover:text-white transition-colors group",
              },
              "Enroll Now ",
              /*#__PURE__*/ React.createElement(Icon, {
                name: "arrow-right",
                className:
                  "ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform",
              }),
            ),
          ),
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className:
                "hover-glow-card bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl hover:-translate-y-2 transition-transform reveal-pop delay-200 z-10 bg-clip-padding",
            },
            /*#__PURE__*/ React.createElement(
              "div",
              {
                className:
                  "bg-llc-yellow text-black px-4 py-1.5 rounded-full inline-block font-black text-[10px] uppercase tracking-widest mb-6",
              },
              "Language",
            ),
            /*#__PURE__*/ React.createElement(
              "h3",
              {
                className:
                  "text-2xl md:text-4xl font-black mb-4 uppercase italic",
              },
              "Bahasa Melayu",
            ),
            /*#__PURE__*/ React.createElement(
              "p",
              {
                className: "text-gray-400 font-light leading-relaxed mb-8",
              },
              "Master the national language of Malaysia with our structured courses designed for conversational fluency and professional proficiency.",
            ),
            /*#__PURE__*/ React.createElement(
              "a",
              {
                href: "#admission",
                className:
                  "text-llc-yellow font-bold uppercase tracking-wider text-sm flex items-center hover:text-white transition-colors group",
              },
              "Enroll Now ",
              /*#__PURE__*/ React.createElement(Icon, {
                name: "arrow-right",
                className:
                  "ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform",
              }),
            ),
          ),
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className:
                "hover-glow-card bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl hover:-translate-y-2 transition-transform reveal-pop delay-300 z-10 bg-clip-padding",
            },
            /*#__PURE__*/ React.createElement(
              "div",
              {
                className:
                  "bg-white text-black px-4 py-1.5 rounded-full inline-block font-black text-[10px] uppercase tracking-widest mb-6",
              },
              "Language",
            ),
            /*#__PURE__*/ React.createElement(
              "h3",
              {
                className:
                  "text-2xl md:text-4xl font-black mb-4 uppercase italic",
              },
              "Japanese",
            ),
            /*#__PURE__*/ React.createElement(
              "p",
              {
                className: "text-gray-400 font-light leading-relaxed mb-8",
              },
              "Learn Japanese from basics to advanced levels. Improve your speaking, listening, reading, and writing skills for travel, work, or JLPT preparation.",
            ),
            /*#__PURE__*/ React.createElement(
              "a",
              {
                href: "#admission",
                className:
                  "text-white font-bold uppercase tracking-wider text-sm flex items-center hover:text-llc-yellow transition-colors group",
              },
              "Enroll Now ",
              /*#__PURE__*/ React.createElement(Icon, {
                name: "arrow-right",
                className:
                  "ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform",
              }),
            ),
          ),
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className:
                "hover-glow-card bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl hover:-translate-y-2 transition-transform reveal-pop delay-400 z-10 bg-clip-padding",
            },
            /*#__PURE__*/ React.createElement(
              "div",
              {
                className:
                  "bg-llc-yellow text-black px-4 py-1.5 rounded-full inline-block font-black text-[10px] uppercase tracking-widest mb-6",
              },
              "Language",
            ),
            /*#__PURE__*/ React.createElement(
              "h3",
              {
                className:
                  "text-2xl md:text-4xl font-black mb-4 uppercase italic",
              },
              "French",
            ),
            /*#__PURE__*/ React.createElement(
              "p",
              {
                className: "text-gray-400 font-light leading-relaxed mb-8",
              },
              "Immerse yourself in the French language and culture. Our courses cover conversational French, grammar, and vocabulary for personal and professional growth.",
            ),
            /*#__PURE__*/ React.createElement(
              "a",
              {
                href: "#admission",
                className:
                  "text-llc-yellow font-bold uppercase tracking-wider text-sm flex items-center hover:text-white transition-colors group",
              },
              "Enroll Now ",
              /*#__PURE__*/ React.createElement(Icon, {
                name: "arrow-right",
                className:
                  "ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform",
              }),
            ),
          ),
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className:
                "hover-glow-card bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl hover:-translate-y-2 transition-transform reveal-pop delay-400 z-10 bg-clip-padding",
            },
            /*#__PURE__*/ React.createElement(
              "div",
              {
                className:
                  "bg-white text-black px-4 py-1.5 rounded-full inline-block font-black text-[10px] uppercase tracking-widest mb-6",
              },
              "Exam Prep",
            ),
            /*#__PURE__*/ React.createElement(
              "h3",
              {
                className:
                  "text-2xl md:text-4xl font-black mb-4 uppercase italic",
              },
              "IELTS Preparation",
            ),
            /*#__PURE__*/ React.createElement(
              "p",
              {
                className: "text-gray-400 font-light leading-relaxed mb-8",
              },
              "Targeted training strategies, mock exams, and personalized feedback to help you achieve your required band score in the IELTS examination.",
            ),
            /*#__PURE__*/ React.createElement(
              "a",
              {
                href: "#admission",
                className:
                  "text-white font-bold uppercase tracking-wider text-sm flex items-center hover:text-llc-yellow transition-colors group",
              },
              "Enroll Now ",
              /*#__PURE__*/ React.createElement(Icon, {
                name: "arrow-right",
                className:
                  "ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform",
              }),
            ),
          ),
        ),
      ),
    ),
    /*#__PURE__*/ React.createElement(
      "section",
      {
        id: "admission",
        className: "py-16 md:py-24 bg-white",
      },
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className: "max-w-7xl mx-auto px-4 sm:px-6",
        },
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className: "text-center mb-10 md:mb-16",
          },
          /*#__PURE__*/ React.createElement(
            "h2",
            {
              className:
                "text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 reveal-jump",
            },
            "ADMISSION",
          ),
          /*#__PURE__*/ React.createElement("div", {
            className: "w-12 sm:w-16 h-1 bg-llc-yellow mx-auto rounded-full",
          }),
        ),
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className:
              "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8",
          },
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className:
                "bg-gray-50 p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] border-t-8 border-llc-yellow shadow-lg reveal-left",
            },
            /*#__PURE__*/ React.createElement(
              "h3",
              {
                className:
                  "text-xl md:text-2xl font-black uppercase mb-6 md:mb-8 tracking-tighter italic",
              },
              "Documents",
            ),
            /*#__PURE__*/ React.createElement(
              "ul",
              {
                className: "space-y-4 md:space-y-6",
              },
              [
                "Passport (All Pages)",
                "Passport Photo (White Background)",
                "Secondary School Leaving Certificate",
                React.createElement(
                  React.Fragment,
                  null,
                  "Health Declaration ",
                  React.createElement(
                    "a",
                    {
                      href: "https://visa.educationmalaysia.gov.my/media/docs/Lampiran_B_-_Health_Declaration_Form_For_Applicant.pdf",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className:
                        "inline-block text-orange-500 hover:text-orange-600 hover:scale-105 transition-transform duration-300 ease-in-out font-semibold",
                    },
                    "Form",
                  ),
                ),
              ].map((item, i) =>
                /*#__PURE__*/ React.createElement(
                  "li",
                  {
                    key: i,
                    className:
                      "flex items-center space-x-3 md:space-x-4 reveal-pop delay-100",
                  },
                  /*#__PURE__*/ React.createElement(
                    "div",
                    {
                      className:
                        "bg-llc-yellow p-1.5 md:p-2 rounded-lg flex-shrink-0",
                    },
                    /*#__PURE__*/ React.createElement(Icon, {
                      name: "check",
                      className: "w-3 h-3 md:w-4 md:h-4 text-black",
                    }),
                  ),
                  /*#__PURE__*/ React.createElement(
                    "span",
                    {
                      className: "text-base md:text-lg font-bold text-gray-800",
                    },
                    item,
                  ),
                ),
              ),
              /*#__PURE__*/ React.createElement(
                "li",
                {
                  className:
                    "flex items-start space-x-3 md:space-x-4 reveal-pop delay-100",
                },
                /*#__PURE__*/ React.createElement(
                  "div",
                  {
                    className:
                      "bg-llc-yellow p-1.5 md:p-2 rounded-lg flex-shrink-0 mt-0.5",
                  },
                  /*#__PURE__*/ React.createElement(Icon, {
                    name: "check",
                    className: "w-3 h-3 md:w-4 md:h-4 text-black",
                  }),
                ),
                /*#__PURE__*/ React.createElement(
                  "div",
                  null,
                  /*#__PURE__*/ React.createElement(
                    "span",
                    {
                      className:
                        "block text-sm md:text-base font-bold text-gray-800",
                    },
                    "Students from Sub-Saharan Countries",
                  ),
                  /*#__PURE__*/ React.createElement(
                    "span",
                    {
                      className:
                        "block text-xs md:text-sm leading-relaxed font-semibold text-gray-600 mt-0.5",
                    },
                    "Yellow Fever Vaccination Certificate",
                  ),
                ),
              ),
            ),
          ),
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className:
                "bg-gray-900 p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] text-white shadow-2xl reveal-pop",
            },
            /*#__PURE__*/ React.createElement(
              "h3",
              {
                className:
                  "text-xl md:text-2xl font-black uppercase mb-6 md:mb-8 tracking-tighter text-llc-yellow italic",
              },
              "Payment Stages",
            ),
            /*#__PURE__*/ React.createElement(
              "div",
              {
                className: "space-y-6 md:space-y-8",
              },
              [
                {
                  stage: "Stage 1",
                  amt: "RM 3,500",
                  desc: "Initial Registration",
                },
                {
                  stage: "Stage 2",
                  amt: "Upon e-VAL",
                  desc: "Visa Approval Letter",
                },
                {
                  stage: "Stage 3",
                  amt: "Prior Arrival",
                  desc: "Before Departure",
                },
              ].map((step, i) =>
                /*#__PURE__*/ React.createElement(
                  "div",
                  {
                    key: i,
                    className:
                      "border-l-2 border-llc-yellow/30 pl-4 md:pl-6 relative reveal-right",
                  },
                  /*#__PURE__*/ React.createElement("div", {
                    className:
                      "absolute -left-[5px] md:-left-[7px] top-0 w-2 h-2 md:w-3 md:h-3 bg-llc-yellow rounded-full",
                  }),
                  /*#__PURE__*/ React.createElement(
                    "p",
                    {
                      className:
                        "text-llc-yellow font-black text-[8px] md:text-[9px] uppercase tracking-widest mb-1",
                    },
                    step.stage,
                  ),
                  /*#__PURE__*/ React.createElement(
                    "p",
                    {
                      className: "text-xl md:text-2xl font-black mb-0.5",
                    },
                    step.amt,
                  ),
                  /*#__PURE__*/ React.createElement(
                    "p",
                    {
                      className:
                        "text-[9px] md:text-[10px] text-gray-400 font-medium",
                    },
                    step.desc,
                  ),
                ),
              ),
            ),
          ),
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className:
                "bg-gray-50 p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] border-t-8 border-llc-yellow shadow-lg reveal-right md:col-span-2 lg:col-span-1",
            },
            /*#__PURE__*/ React.createElement(
              "h3",
              {
                className:
                  "text-xl md:text-2xl font-black uppercase mb-4 md:mb-6 tracking-tighter italic",
              },
              "Refund Policy",
            ),
            /*#__PURE__*/ React.createElement(
              "div",
              {
                className: "space-y-4 md:space-y-6",
              },
              /*#__PURE__*/ React.createElement(
                "p",
                {
                  className:
                    "text-sm md:text-md font-bold italic leading-relaxed text-gray-700",
                },
                "Balance payments (Medical, Visa, Insurance) are refundable if rejected.",
              ),
              /*#__PURE__*/ React.createElement(
                "div",
                {
                  className:
                    "p-4 md:p-5 bg-white border border-red-100 border-l-4 border-l-red-500 rounded-xl md:rounded-2xl",
                },
                /*#__PURE__*/ React.createElement(
                  "p",
                  {
                    className:
                      "text-[9px] md:text-[11px] font-black text-red-900 leading-tight",
                  },
                  "NO REFUNDS IF REJECTED DUE TO MEDICAL OR COMPLIANCE ISSUES.",
                ),
              ),
            ),
          ),
        ),
      ),
    ),
    /*#__PURE__*/ React.createElement(
      "section",
      {
        id: "partnership",
        className: "py-16 md:py-24 bg-gray-50",
      },
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className: "max-w-7xl mx-auto px-4 sm:px-6",
        },
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className:
              "bg-llc-yellow p-8 sm:p-12 md:p-20 rounded-3xl md:rounded-[4rem] text-black relative overflow-hidden shadow-2xl reveal-jump",
          },
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className: "relative z-10 text-center",
            },
            /*#__PURE__*/ React.createElement(
              "h2",
              {
                className:
                  "text-3xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter leading-tight mb-4 md:mb-8 reveal-pop italic",
              },
              "PARTNERS WANTED",
            ),
            /*#__PURE__*/ React.createElement(
              "p",
              {
                className:
                  "text-base sm:text-xl md:text-3xl font-bold max-w-4xl mx-auto mb-10 md:mb-16 opacity-80",
              },
              "Recruit students for quality education and earn attractive commissions.",
            ),
            /*#__PURE__*/ React.createElement(
              "div",
              {
                className:
                  "grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 text-left",
              },
              /*#__PURE__*/ React.createElement(
                "div",
                {
                  className:
                    "bg-white/40 p-6 md:p-8 rounded-2xl md:rounded-[2.5rem] backdrop-blur-md reveal-left",
                },
                /*#__PURE__*/ React.createElement(
                  "h4",
                  {
                    className:
                      "text-lg md:text-xl font-black mb-4 md:mb-6 uppercase italic",
                  },
                  "Benefits",
                ),
                /*#__PURE__*/ React.createElement(
                  "ul",
                  {
                    className:
                      "space-y-2 md:space-y-3 font-bold text-sm md:text-md",
                  },
                  [
                    "Competitive Commission",
                    "Fast Enrollment",
                    "Academic Support",
                    "Timely Payments",
                  ].map((item) =>
                    /*#__PURE__*/ React.createElement(
                      "li",
                      {
                        key: item,
                        className: "flex items-center space-x-3",
                      },
                      /*#__PURE__*/ React.createElement(
                        "div",
                        {
                          className:
                            "w-4 h-4 md:w-5 md:h-5 bg-black rounded-full flex items-center justify-center flex-shrink-0",
                        },
                        /*#__PURE__*/ React.createElement(Icon, {
                          name: "check",
                          className: "w-2 h-2 md:w-3 md:h-3 text-white",
                        }),
                      ),
                      /*#__PURE__*/ React.createElement("span", null, item),
                    ),
                  ),
                ),
              ),
              /*#__PURE__*/ React.createElement(
                "div",
                {
                  className:
                    "bg-black text-white p-6 md:p-8 rounded-2xl md:rounded-[2.5rem] shadow-2xl reveal-right",
                },
                /*#__PURE__*/ React.createElement(
                  "h4",
                  {
                    className:
                      "text-lg md:text-xl font-black mb-4 md:mb-6 uppercase text-llc-yellow italic",
                  },
                  "Join Us",
                ),
                /*#__PURE__*/ React.createElement(
                  "p",
                  {
                    className: "text-sm md:text-md opacity-70 mb-6 md:mb-8",
                  },
                  "We are looking for student recruitment agents and education agencies worldwide.",
                ),
                /*#__PURE__*/ React.createElement(
                  "button",
                  {
                    onClick: () => setIsAgentModalOpen(true),
                    className:
                      "w-full bg-llc-yellow text-black py-3 md:py-4 rounded-xl md:rounded-2xl font-black text-base md:text-lg hover:bg-white transition-all uppercase tracking-tighter",
                  },
                  "Apply Now",
                ),
              ),
            ),
          ),
        ),
      ),
    ),
    /*#__PURE__*/ React.createElement(
      "section",
      {
        id: "accommodation",
        className: "py-16 md:py-24 bg-white text-center",
      },
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className: "max-w-7xl mx-auto px-4 sm:px-6",
        },
        /*#__PURE__*/ React.createElement(
          "h2",
          {
            className:
              "text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tighter mb-2 md:mb-4 reveal-pop",
          },
          "Holiday Villa",
        ),
        /*#__PURE__*/ React.createElement(
          "p",
          {
            className:
              "text-gray-500 font-bold uppercase tracking-[0.2em] md:tracking-[0.4em] text-[8px] md:text-[10px] mb-10 md:mb-16 reveal delay-100",
          },
          "Premium student living in Kuala Lumpur",
        ),
        /*#__PURE__*/ React.createElement(ImageSlider, {
          images: accommodationImages,
        }),
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className:
              "mt-10 md:mt-16 bg-gray-900 p-6 md:p-10 rounded-3xl md:rounded-[3rem] shadow-2xl inline-block max-w-3xl border-t-8 border-llc-yellow reveal-jump mx-4 sm:mx-0",
          },
          /*#__PURE__*/ React.createElement(Icon, {
            name: "home",
            className:
              "text-llc-yellow w-8 h-8 md:w-12 md:h-12 mx-auto mb-4 md:mb-6 float-anim",
          }),
          /*#__PURE__*/ React.createElement(
            "h3",
            {
              className:
                "text-xl md:text-2xl font-black mb-3 md:mb-4 uppercase tracking-tighter text-white italic",
            },
            "Strategic Comfort",
          ),
          /*#__PURE__*/ React.createElement(
            "p",
            {
              className:
                "text-gray-400 font-light text-base md:text-xl leading-relaxed italic",
            },
            "Safe, convenient, and fully equipped facilities at Holiday Villa.",
          ),
        ),
      ),
    ),
    /*#__PURE__*/ React.createElement(
      "section",
      {
        id: "team",
        className: "py-16 md:py-24 bg-gray-50 reveal",
      },
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className: "max-w-7xl mx-auto px-4 sm:px-6 text-center",
        },
        /*#__PURE__*/ React.createElement(
          "h2",
          {
            className:
              "text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tighter mb-10 md:mb-20 reveal-pop",
          },
          "ORGANISATION CHART",
        ),
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className: "w-full overflow-x-auto hide-scrollbar pb-6",
          },
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className:
                "relative isolate w-max lg:w-full min-w-full inline-block mx-auto pb-6 md:pb-12 px-4 md:px-0",
            },
            /*#__PURE__*/ React.createElement("img", {
              src: "images/logo/Windfield_logo_Without_name.png",
              alt: "",
              "aria-hidden": true,
              className:
                "pointer-events-none absolute left-1/2 top-1/2 z-0 w-64 -translate-x-1/2 -translate-y-1/2 opacity-[0.08] md:w-96",
            }),
            /*#__PURE__*/ React.createElement(
              "div",
              {
                className: "relative z-10",
              },
            /*#__PURE__*/ React.createElement(OrgMember, {
              name: "Dr. Loganathan",
              role: "Founder / Director",
              photo: "/images/Ogranization%20chart/founder.jpg",
            }),
            /*#__PURE__*/ React.createElement("div", {
              className: "org-line reveal",
            }),
            /*#__PURE__*/ React.createElement(OrgMember, {
              name: "Vilvamalar Arioli",
              role: "Principal",
              photo: "/images/Ogranization%20chart/principal.jpg",
              delay: "delay-100",
            }),
            /*#__PURE__*/ React.createElement("div", {
              className: "org-line reveal delay-200",
            }),
            /*#__PURE__*/ React.createElement(
              "div",
              {
                className: "relative pt-6 md:pt-12",
              },
              /*#__PURE__*/ React.createElement("div", {
                className:
                  "absolute top-0 left-[10%] right-[10%] h-0.5 bg-llc-yellow/20 reveal",
              }),
              /*#__PURE__*/ React.createElement(
                "div",
                {
                  className:
                    "grid w-fit grid-cols-5 gap-4 sm:gap-8 md:gap-16 mx-auto",
                },
                /*#__PURE__*/ React.createElement(
                  "div",
                  {
                    className: "relative",
                  },
                  /*#__PURE__*/ React.createElement("div", {
                    className:
                      "absolute top-[-1.5rem] md:top-[-3rem] left-1/2 w-0.5 h-[1.5rem] md:h-[3rem] bg-llc-yellow/20 reveal delay-200",
                  }),
                  /*#__PURE__*/ React.createElement(OrgMember, {
                    name: "Logeetha Prabhakaran",
                    role: "International Student Officer",
                    photo: "/images/Ogranization%20chart/iso.jpg",
                    delay: "delay-300",
                  }),
                ),
                /*#__PURE__*/ React.createElement(
                  "div",
                  {
                    className: "relative",
                  },
                  /*#__PURE__*/ React.createElement("div", {
                    className:
                      "absolute top-[-1.5rem] md:top-[-3rem] left-1/2 w-0.5 h-[1.5rem] md:h-[3rem] bg-llc-yellow/20 reveal delay-200",
                  }),
                  /*#__PURE__*/ React.createElement(OrgMember, {
                    name: "Peraveen Maniam",
                    role: "Center Manager / Lecturer",
                    photo: "/images/Ogranization%20chart/center%20manager.png",
                    delay: "delay-300",
                  }),
                ),
                /*#__PURE__*/ React.createElement(
                  "div",
                  {
                    className: "relative",
                  },
                  /*#__PURE__*/ React.createElement("div", {
                    className:
                      "absolute top-[-1.5rem] md:top-[-3rem] left-1/2 w-0.5 h-[1.5rem] md:h-[3rem] bg-llc-yellow/20 reveal delay-200",
                  }),
                  /*#__PURE__*/ React.createElement(OrgMember, {
                    name: "Bodrul Huda",
                    role: "Administrator",
                    delay: "delay-300",
                  }),
                ),
                /*#__PURE__*/ React.createElement(
                  "div",
                  {
                    className: "relative",
                  },
                  /*#__PURE__*/ React.createElement("div", {
                    className:
                      "absolute top-[-1.5rem] md:top-[-3rem] left-1/2 w-0.5 h-[1.5rem] md:h-[3rem] bg-llc-yellow/20 reveal delay-200",
                  }),
                  /*#__PURE__*/ React.createElement(OrgMember, {
                    name: "Daarshaan A/L Jevagan",
                    role: "Finance Department",
                    delay: "delay-300",
                  }),
                ),
                /*#__PURE__*/ React.createElement(
                  "div",
                  {
                    className: "relative",
                  },
                  /*#__PURE__*/ React.createElement("div", {
                    className:
                      "absolute top-[-1.5rem] md:top-[-3rem] left-1/2 w-0.5 h-[1.5rem] md:h-[3rem] bg-llc-yellow/20 reveal delay-200",
                  }),
                  /*#__PURE__*/ React.createElement(OrgMember, {
                    name: "Ameilda A/P Yesudas",
                    role: "Marketing Department",
                    photo: "/images/Ogranization%20chart/marketing.jpg",
                    delay: "delay-300",
                  }),
                ),
              ),
            ),
            ),
          ),
        ),
        /*#__PURE__*/ React.createElement(
          "p",
          {
            className:
              "text-[10px] text-gray-400 md:hidden mt-2 italic animate-pulse",
          },
          "Swipe to see full chart",
        ),
      ),
    ),
    /*#__PURE__*/ React.createElement(
      "section",
      {
        id: "contact",
        className: "py-16 md:py-24 bg-white",
      },
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className: "max-w-7xl mx-auto px-4 sm:px-6",
        },
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className: "grid lg:grid-cols-12 gap-8 md:gap-12",
          },
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className: "lg:col-span-5 flex flex-col space-y-12 md:space-y-16",
            },
            /*#__PURE__*/ React.createElement(
              "div",
              {
                className: "reveal-left",
              },
              /*#__PURE__*/ React.createElement(
                "h2",
                {
                  className:
                    "text-4xl sm:text-5xl md:text-6xl font-black uppercase mb-8 md:mb-12 tracking-tighter italic text-center lg:text-left",
                },
                "GET IN ",
                /*#__PURE__*/ React.createElement(
                  "span",
                  {
                    className: "text-llc-yellow",
                  },
                  "TOUCH",
                ),
              ),
              /*#__PURE__*/ React.createElement(
                "div",
                {
                  className: "space-y-6 md:space-y-10",
                },
                [
                  {
                    icon: "map-pin",
                    title: "Location",
                    detail:
                      "C-7-3 Block C, Megan Avenue 1,\n189, Jalan Tun Razak 50400,\nKuala Lumpur, Malaysia.",
                  },
                  {
                    icon: "phone-call",
                    title: "Office",
                    detail: "+603-78876578",
                  },
                  {
                    icon: "smartphone",
                    title: "Direct Line",
                    detail: "+6016-2203789",
                  },
                  // {
                  //   icon: "mail",
                  //   title: "Email",
                  //   detail: "admin@lexiconlanguagecenter.edu.my",
                  // },
                ].map((item, i) =>
                  /*#__PURE__*/ React.createElement(
                    "div",
                    {
                      key: i,
                      className:
                        "flex items-start space-x-4 md:space-x-6 group reveal-pop",
                      style: {
                        animationDelay: `${i * 100}ms`,
                      },
                    },
                    /*#__PURE__*/ React.createElement(
                      "div",
                      {
                        className:
                          "bg-llc-yellow p-3 md:p-4 rounded-xl md:rounded-2xl text-black group-hover:scale-110 transition-transform flex-shrink-0",
                      },
                      /*#__PURE__*/ React.createElement(Icon, {
                        name: item.icon,
                        className: "w-5 h-5 md:w-6 md:h-6",
                      }),
                    ),
                    /*#__PURE__*/ React.createElement(
                      "div",
                      null,
                      /*#__PURE__*/ React.createElement(
                        "h4",
                        {
                          className:
                            "font-black text-lg md:text-xl mb-1 text-gray-900 uppercase tracking-wider italic",
                        },
                        item.title,
                      ),
                      item.title === "Email"
                        ? /*#__PURE__*/ React.createElement(
                            "a",
                            {
                              href: `mailto:${item.detail}`,
                              className:
                                "text-gray-500 text-sm md:text-md leading-relaxed font-bold whitespace-pre-line hover:text-llc-yellow transition-colors",
                            },
                            item.detail,
                          )
                        : /*#__PURE__*/ React.createElement(
                            "p",
                            {
                              className:
                                "text-gray-500 text-sm md:text-md leading-relaxed font-bold whitespace-pre-line",
                            },
                            item.detail,
                          ),
                    ),
                  ),
                ),
              ),
            ),
            /*#__PURE__*/ React.createElement(
              "div",
              {
                className:
                  "bg-gray-900 p-6 sm:p-8 md:p-10 rounded-3xl md:rounded-[2.5rem] shadow-2xl reveal-left",
              },
              /*#__PURE__*/ React.createElement(
                "h3",
                {
                  className:
                    "text-2xl md:text-3xl font-black mb-6 md:mb-8 uppercase tracking-tighter text-white italic text-center md:text-left",
                },
                "Course Inquiry",
              ),
              /*#__PURE__*/ React.createElement(
                "form",
                {
                  onSubmit: async (e) => {
                    e.preventDefault();
                    setSendStatus("sending");
                    const formData = new FormData(e.target);
                    try {
                      const res = await fetch("send_email.php", {
                        method: "POST",
                        body: formData,
                      });
                      if (res.ok) {
                        setSendStatus("success");
                        e.target.reset();
                        setTimeout(() => setSendStatus("idle"), 2500);
                      } else {
                        setSendStatus("error");
                        setTimeout(() => setSendStatus("idle"), 3000);
                      }
                    } catch (err) {
                      setSendStatus("error");
                      setTimeout(() => setSendStatus("idle"), 3000);
                    }
                  },
                  className: "space-y-4 md:space-y-5",
                },
                /*#__PURE__*/ React.createElement(
                  "div",
                  {
                    className: "grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5",
                  },
                  /*#__PURE__*/ React.createElement("input", {
                    type: "text",
                    name: "first_name",
                    required: true,
                    placeholder: "FIRST NAME",
                    className:
                      "w-full p-3 bg-white/5 border border-white/10 md:border-2 rounded-xl text-white focus:border-llc-yellow outline-none transition-all font-black text-[10px] md:text-xs",
                  }),
                  /*#__PURE__*/ React.createElement("input", {
                    type: "text",
                    name: "last_name",
                    required: true,
                    placeholder: "LAST NAME",
                    className:
                      "w-full p-3 bg-white/5 border border-white/10 md:border-2 rounded-xl text-white focus:border-llc-yellow outline-none transition-all font-black text-[10px] md:text-xs",
                  }),
                ),
                /*#__PURE__*/ React.createElement("input", {
                  type: "email",
                  name: "email",
                  required: true,
                  placeholder: "EMAIL ADDRESS",
                  className:
                    "w-full p-3 bg-white/5 border border-white/10 md:border-2 rounded-xl text-white focus:border-llc-yellow outline-none transition-all font-black text-[10px] md:text-xs",
                }),
                /*#__PURE__*/ React.createElement("textarea", {
                  name: "message",
                  required: true,
                  placeholder: "HOW CAN WE HELP YOU?",
                  className:
                    "w-full p-3 bg-white/5 border border-white/10 md:border-2 rounded-xl text-white focus:border-llc-yellow outline-none transition-all font-black text-[10px] md:text-xs",
                  rows: "3",
                }),
                /*#__PURE__*/ React.createElement(
                  "button",
                  {
                    type: "submit",
                    className:
                      "w-full bg-llc-yellow text-black py-4 rounded-xl font-black uppercase tracking-[0.1em] text-sm md:text-md hover:bg-white transition-all shadow-2xl mt-2",
                  },
                  "SEND MESSAGE",
                ),
              ),
            ),
          ),
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className:
                "lg:col-span-7 h-[400px] lg:h-auto min-h-[500px] rounded-3xl md:rounded-[3rem] overflow-hidden shadow-2xl border-[6px] md:border-[10px] border-gray-100 reveal-right map-container mt-12 lg:mt-0",
            },
            /*#__PURE__*/ React.createElement("iframe", {
              src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15935.044184303075!2d101.70450895320036!3d3.157582086664976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc49cf1985e1f3%3A0x1c93c2a6d1db1ccd!2sWindfield%20International%20Language%20Center%20(Cawangan%20Megan%20Avenue%201)!5e0!3m2!1sen!2sus!4v1795750771115!5m2!1sen!2sus",
              width: "100%",
              height: "100%",
              style: {
                border: 0,
                minHeight: "100%",
              },
              allowFullScreen: "",
              loading: "lazy",
            }),
          ),
        ),
      ),
    ),
    /*#__PURE__*/ React.createElement(
      "footer",
      {
        className:
          "bg-[#050505] text-white py-20 md:py-32 overflow-hidden relative border-t border-white/5",
      },
      /*#__PURE__*/ React.createElement("div", {
        className:
          "absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-llc-yellow/50 to-transparent",
      }),
      /*#__PURE__*/ React.createElement("div", {
        className:
          "absolute top-0 left-1/4 w-96 h-96 bg-llc-yellow/5 rounded-full blur-[120px] pointer-events-none",
      }),
      /*#__PURE__*/ React.createElement("div", {
        className:
          "absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none",
      }),
      /*#__PURE__*/ React.createElement(
        "div",
        {
          className: "max-w-7xl mx-auto px-4 sm:px-6 relative z-10",
        },
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className:
              "grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 pb-16 border-b border-white/10",
          },
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className: "lg:col-span-5 space-y-8",
            },
            /*#__PURE__*/ React.createElement(
              "div",
              {
                className: "relative inline-block",
              },
              /*#__PURE__*/ React.createElement("div", {
                className:
                  "absolute inset-0 bg-llc-yellow/20 blur-2xl rounded-full scale-150 opacity-50",
              }),
              /*#__PURE__*/ React.createElement("img", {
                src: logoUrl,
                alt: "Logo",
                className: "h-24 md:h-32 w-auto relative z-10",
              }),
            ),
            /*#__PURE__*/ React.createElement(
              "p",
              {
                className:
                  "text-white/40 text-lg md:text-xl leading-relaxed font-light italic max-w-md",
              },
              '"To be recognised as an outstanding school totally committed to the education and well-being of its students."',
            ),
          ),
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className: "lg:col-span-3 grid grid-cols-1 gap-8",
            },
            /*#__PURE__*/ React.createElement(
              "div",
              null,
              /*#__PURE__*/ React.createElement(
                "h4",
                {
                  className:
                    "text-llc-yellow font-black uppercase text-xs tracking-[0.3em] mb-8",
                },
                "Navigation",
              ),
              /*#__PURE__*/ React.createElement(
                "div",
                {
                  className: "flex flex-col space-y-4",
                },
                ["Home", "About", "Courses", "Admission", "Partnership"].map(
                  (item) =>
                    /*#__PURE__*/ React.createElement(
                      "a",
                      {
                        key: item,
                        href: `#${item.toLowerCase()}`,
                        className:
                          "text-white/60 hover:text-white transition-colors font-bold text-lg uppercase tracking-widest flex items-center group",
                      },
                      /*#__PURE__*/ React.createElement("span", {
                        className:
                          "w-0 group-hover:w-4 h-px bg-llc-yellow mr-0 group-hover:mr-3 transition-all",
                      }),
                      item,
                    ),
                ),
              ),
            ),
          ),
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className: "lg:col-span-4",
            },
            /*#__PURE__*/ React.createElement(
              "h4",
              {
                className:
                  "text-llc-yellow font-black uppercase text-xs tracking-[0.3em] mb-8",
              },
              "Contact Us",
            ),
            /*#__PURE__*/ React.createElement(
              "div",
              {
                className: "space-y-6",
              },
              /*#__PURE__*/ React.createElement(
                "div",
                {
                  className: "flex items-start space-x-4",
                },
                /*#__PURE__*/ React.createElement(
                  "div",
                  {
                    className:
                      "w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0",
                  },
                  /*#__PURE__*/ React.createElement(Icon, {
                    name: "map-pin",
                    className: "w-5 h-5 text-llc-yellow",
                  }),
                ),
                /*#__PURE__*/ React.createElement(
                  "p",
                  {
                    className: "text-white/60 text-sm leading-relaxed",
                  },
                  "C-7-3 Block C, Megan Avenue 1, 189, Jalan Tun Razak 50400, Kuala Lumpur, Malaysia.",
                ),
              ),
              /*#__PURE__*/ React.createElement(
                "div",
                {
                  className: "flex items-center space-x-4",
                },
                /*#__PURE__*/ React.createElement(
                  "div",
                  {
                    className:
                      "w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0",
                  },
                  /*#__PURE__*/ React.createElement(Icon, {
                    name: "phone",
                    className: "w-5 h-5 text-llc-yellow",
                  }),
                ),
                /*#__PURE__*/ React.createElement(
                  "p",
                  {
                    className: "text-white/60 text-sm",
                  },
                  "+603-78876578",
                ),
              ),
              /*#__PURE__*/ React.createElement(
                "div",
                {
                  className: "flex items-center space-x-4",
                },
                // /*#__PURE__*/ React.createElement(
                //   "div",
                //   {
                //     className:
                //       "w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0",
                //   },
                //   /*#__PURE__*/ React.createElement(Icon, {
                //     name: "mail",
                //     className: "w-5 h-5 text-llc-yellow",
                //   }),
                // ),
                // /*#__PURE__*/ React.createElement(
                //   "a",
                //   {
                //     href: "mailto:admin@lexiconlanguagecenter.edu.my",
                //     className:
                //       "text-white/60 text-sm hover:text-llc-yellow transition-colors",
                //   },
                //   "admin@lexiconlanguagecenter.edu.my",
                // ),
              ),
            ),
          ),
        ),
        /*#__PURE__*/ React.createElement(
          "div",
          {
            className:
              "pt-10 flex flex-col md:flex-row justify-between items-center gap-6",
          },
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className: "flex flex-col items-center md:items-start space-y-1",
            },
            /*#__PURE__*/ React.createElement(
              "p",
              {
                className:
                  "text-white/30 text-[10px] font-bold uppercase tracking-[0.2em]",
              },
              "\xA9 ",
              new Date().getFullYear(),
              " Windfield International Language Center. All Rights Reserved.",
            ),
            /*#__PURE__*/ React.createElement(
              "p",
              {
                className:
                  "text-white/10 text-[8px] font-bold uppercase tracking-[0.2em]",
              },
              "Developed by ",
              /*#__PURE__*/ React.createElement(
                "a",
                {
                  href: "https://itman.my",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "hover:text-llc-yellow transition-colors",
                },
                "IT MAN TECHNOLOGIES",
              ),
            ),
          ),
          /*#__PURE__*/ React.createElement(
            "div",
            {
              className: "flex items-center space-x-8",
            },
            /*#__PURE__*/ React.createElement(
              "button",
              {
                onClick: () => setIsPrivacyOpen(true),
                className:
                  "text-white/20 hover:text-white text-[10px] font-bold uppercase tracking-widest transition-colors",
              },
              "Privacy Policy",
            ),
            /*#__PURE__*/ React.createElement(
              "button",
              {
                onClick: () => setIsTermsOpen(true),
                className:
                  "text-white/20 hover:text-white text-[10px] font-bold uppercase tracking-widest transition-colors",
              },
              "Terms of Service",
            ),
          ),
        ),
      ),
    ),
  );
};
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(/*#__PURE__*/ React.createElement(App, null));
