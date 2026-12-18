const campusNames = {
            mochis: "Mochis (Sinaloa)",
            mazatlan: "Mazatlán (Sinaloa)",
            guadalajara: "Guadalajara (Jalisco)",
            zapopan: "Zapopan (Jalisco)"
        };

        const posts = [
            {
                id: 1,
                user: "comunidad_dev",
                initials: "CD",
                campus: "mazatlan",
                tag: "Proyecto Web",
                title: "Sesión de arquitectura y diseño de interfaz",
                caption: "Armando el MVP del feed cronológico inverso y probando la navegación entre campus.",
                likes: 28,
                liked: false,
                time: "Hace 15 min"
            },
            {
                id: 2,
                user: "apuntes_uni",
                initials: "AU",
                campus: "zapopan",
                tag: "Bases de Datos",
                title: "Guía rápida de índices en PostgreSQL",
                caption: "Resumen para consultas de seguidores/seguidos y feeds antes de escalar.",
                likes: 41,
                liked: true,
                time: "Hace 1 hora"
            }
        ];

        const feedList = document.getElementById("feed-list");
        const campusSelect = document.getElementById("campus-select");
        const campusLabel = document.getElementById("campus-label");
        const profileCampus = document.getElementById("profile-campus");
        const postCountLabel = document.getElementById("post-count-label");
        const statPosts = document.getElementById("stat-posts");

        function renderFeed() {
            feedList.innerHTML = "";
            posts.forEach(post => {
                const article = document.createElement("article");
                article.className = "post";
                article.innerHTML = `
                    <div class="post-header">
                        <div class="post-author">
                            <div class="avatar-circle">${post.initials}</div>
                            <div>
                                <div class="post-user">@${post.user}</div>
                                <div class="post-meta">Campus ${campusNames[post.campus] || post.campus}</div>
                            </div>
                        </div>
                        <span class="post-meta">${post.tag}</span>
                    </div>
                    <div class="post-media">
                        <span class="media-tag">${post.tag}</span>
                        <div class="media-title">${post.title}</div>
                    </div>
                    <div class="post-actions">
                        <button class="post-btn ${post.liked ? "liked" : ""}" onclick="toggleLike(${post.id})">
                            ${post.liked ? "♥" : "♡"} <span>${post.likes}</span>
                        </button>
                        <button class="post-btn" onclick="alert('Comentarios listos para conectar al backend')">💬</button>
                    </div>
                    <div class="post-body">
                        <div class="post-likes">${post.likes} me gusta</div>
                        <div><strong>@${post.user}</strong> ${post.caption}</div>
                        <div class="post-time">${post.time}</div>
                    </div>
                `;
                feedList.appendChild(article);
            });
            postCountLabel.textContent = `${posts.length} publicaciones`;
            statPosts.textContent = posts.length;
        }

        function toggleLike(id) {
            const post = posts.find(p => p.id === id);
            if (!post) return;
            post.liked = !post.liked;
            post.likes += post.liked ? 1 : -1;
            renderFeed();
        }

        // Cambio de vista (Inicio / Crear / Perfil)
        function switchView(target) {
            document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
            document.getElementById(`view-${target}`).classList.add("active");

            document.querySelectorAll(".nav-btn, .desktop-tab").forEach(btn => {
                btn.classList.toggle("active", btn.dataset.target === target);
            });
        }

        document.querySelectorAll(".nav-btn, .desktop-tab").forEach(btn => {
            btn.addEventListener("click", () => switchView(btn.dataset.target));
        });

        // Selector de campus
        campusSelect.addEventListener("change", (e) => {
            const val = e.target.value;
            const text = campusNames[val] || val;
            campusLabel.textContent = text;
            profileCampus.textContent = `Campus ${text} · Ingeniería en Software`;
        });

        // Crear nueva publicación (feed cronológico inverso: al inicio)
        document.getElementById("create-post-form").addEventListener("submit", (e) => {
            e.preventDefault();
            const tag = document.getElementById("post-tag").value.trim();
            const text = document.getElementById("post-text").value.trim();
            if (!tag || !text) return;

            posts.unshift({
                id: Date.now(),
                user: "estudiante_tu",
                initials: "EU",
                campus: campusSelect.value,
                tag,
                title: tag,
                caption: text,
                likes: 0,
                liked: false,
                time: "Justo ahora"
            });

            e.target.reset();
            renderFeed();
            switchView("inicio");
        });

        // Notificaciones
        document.getElementById("notif-btn").addEventListener("click", () => {
            document.getElementById("notif-dot").style.display = "none";
            alert("Tienes nuevas interacciones en tu campus.");
        });

        renderFeed();