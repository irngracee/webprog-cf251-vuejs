const app = Vue.createApp({

    data() {
        return {

            message: "CSS and Javascript in their own folders/files",

            manyFoods: [
                {
                    name: "Burrito",
                    url: "images/img_burrito.svg"
                },
                {
                    name: "Salad",
                    url: "images/img_salad.svg"
                },
                {
                    name: "Cake",
                    url: "images/img_cake.svg"
                },
                {
                    name: "Soup",
                    url: "images/img_soup.svg"
                },
                {
                    name: "Fish",
                    url: "images/img_fish.svg"
                },
                {
                    name: "Pizza",
                    url: "images/img_pizza.svg"
                },
                {
                    name: "Rice",
                    url: "images/img_rice.svg"
                }
            ],

            name: "Irene Grace A. Gabuyo",

            welcomeMessage: "Welcome to my personal profile webpage!",

            program: "BS Computer Science | Cybersecurity and Forensics",

            footerProgram: "BS Computer Science — Cybersecurity and Forensics",

            profilePicture: "photo_6244259322100040191_y.jpg",

            educationDescription: "I graduated from STI Global City, where I took the Information Technology strand. I am currently a college student at Asia Pacific College.",

            course: "Bachelor of Science in Computer Science, specializing in Cybersecurity and Forensics (BSCS-CF).",

            experience: "I am currently learning HTML, CSS, Java, programming, and other computer science concepts. I am also exploring web development and cybersecurity.",

            hobbies: [
                "Watching Crime Series",
                "Singing",
                "Playing Games"
            ],

            goals: [
                "Finish my college studies",
                "Become successful in the field of Computer Science",
                "Build a stable career and support my family"
            ],

            dreamBike: "https://www.heromotocorp.com/content/dam/hero-aem-website/in/en-in/premia/x440/360-bike-variant/x440-s/1.jpg",

            websites: [
                {
                    name: "Reddit",
                    url: "https://www.reddit.com/"
                },
                {
                    name: "YouTube",
                    url: "https://www.youtube.com/"
                }
            ],

            skills: [
                "HTML",
                "CSS",
                "Java"
            ],

            educationBackground: [
                {
                    level: "Junior High School",
                    name: 'Benigno "Ninoy" S. Aquino High School'
                },
                {
                    level: "Senior High School",
                    name: "STI Global City"
                },
                {
                    level: "College",
                    name: "Asia Pacific College"
                }
            ],

            aboutBefore: "I enjoy learning and exploring",

            aboutHighlight: "cybersecurity and web development",

            aboutAfter: "I also love singing, watching crime series, and playing games during my free time.",

            navLinks: [
                {
                    label: "Home",
                    href: "#top"
                },
                {
                    label: "About Me",
                    href: "#about-me"
                },
                {
                    label: "Education",
                    href: "#education"
                },
                {
                    label: "Experience",
                    href: "#experience"
                },
                {
                    label: "Hobbies",
                    href: "#hobbies"
                },
                {
                    label: "Gallery",
                    href: "#gallery"
                }
            ],

            menuOpen: false,

            activeSection: "#top",

            year: new Date().getFullYear()

        }
    },

    methods: {

        toggleMenu() {

            this.menuOpen = !this.menuOpen

        },

        selectSection(section) {

            this.activeSection = section

            this.menuOpen = false

        },

        openGallery() {

            const dialog = this.$refs.imageDialog

            if (dialog && !dialog.open) {

                dialog.showModal()

            }

        },

        closeGallery() {

            const dialog = this.$refs.imageDialog

            if (dialog && dialog.open) {

                dialog.close()

            }

        },

        revealCards() {

            const cards = document.querySelectorAll(
                ".profile-card, .profile-section, .page-title"
            )

            if (!("IntersectionObserver" in window)) {

                cards.forEach(card => {

                    card.classList.add("reveal")

                })

                return

            }

            const observer = new IntersectionObserver(entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("reveal")

                        observer.unobserve(entry.target)

                    }

                })

            }, {
                threshold: 0.1
            })

            cards.forEach(card => {

                observer.observe(card)

            })

        },

        handleResize() {

            if (window.innerWidth > 900) {

                this.menuOpen = false

            }

        },

        handleKeydown(event) {

            if (event.key === "Escape") {

                this.menuOpen = false

            }

        }

    },

    mounted() {

        this.revealCards()

        window.addEventListener("resize", this.handleResize)

        window.addEventListener("keydown", this.handleKeydown)

    },

    beforeUnmount() {

        window.removeEventListener("resize", this.handleResize)

        window.removeEventListener("keydown", this.handleKeydown)

    }

})

app.mount("#app")
