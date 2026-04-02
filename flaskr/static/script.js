document.addEventListener("DOMContentLoaded", () => {
    const formatter = new Intl.NumberFormat();
    const toast = document.getElementById("toast");

    const showToast = (message) => {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(showToast.timer);
        showToast.timer = setTimeout(() => {
            toast.classList.remove("show");
        }, 1700);
    };

    const burstHeart = (media) => {
        if (!media) return;
        media.classList.remove("pop");
        void media.offsetWidth;
        media.classList.add("pop");
        setTimeout(() => media.classList.remove("pop"), 800);
    };

    const setActiveNav = () => {
        const path = window.location.pathname;
        const navItems = document.querySelectorAll("[data-route]");

        navItems.forEach((item) => {
            const route = item.getAttribute("data-route");
            item.classList.remove("active");

            if (route === "/" && path === "/") {
                item.classList.add("active");
            } else if (route !== "/" && path.startsWith(route)) {
                item.classList.add("active");
            }
        });
    };

    document.querySelectorAll("[data-post]").forEach((post) => {
        const likeBtn = post.querySelector('[data-action="like"]');
        const commentBtn = post.querySelector('[data-action="comment"]');
        const shareBtn = post.querySelector('[data-action="share"]');
        const saveBtn = post.querySelector('[data-action="save"]');
        const media = post.querySelector("[data-like-target]");
        const commentInput = post.querySelector(".comment-box input");
        const likeCount = post.querySelector("[data-like-count]");

        const baseLikes = Number(likeCount?.dataset.likes || 0);
        let liked = false;
        let saved = false;

        const updateLikeState = () => {
            if (!likeBtn || !likeCount) return;

            likeBtn.classList.toggle("liked", liked);
            const icon = likeBtn.querySelector(".action-icon");
            if (icon) icon.textContent = liked ? "♥" : "♡";

            likeCount.textContent = formatter.format(baseLikes + (liked ? 1 : 0));
        };

        if (likeBtn) {
            likeBtn.addEventListener("click", () => {
                liked = !liked;
                updateLikeState();

                if (liked) {
                    burstHeart(media);
                    showToast("Post liked");
                } else {
                    showToast("Like removed");
                }
            });
        }

        if (media) {
            media.addEventListener("dblclick", () => {
                if (!liked) {
                    liked = true;
                    updateLikeState();
                }
                burstHeart(media);
                showToast("Liked with a double tap");
            });
        }

        if (commentBtn && commentInput) {
            commentBtn.addEventListener("click", () => {
                commentInput.focus();
                showToast("Ready to comment");
            });
        }

        if (shareBtn) {
            shareBtn.addEventListener("click", async () => {
                const text = "Check out this Cats on Skis post: " + window.location.href;

                try {
                    if (navigator.clipboard) {
                        await navigator.clipboard.writeText(text);
                        showToast("Link copied");
                    } else {
                        showToast("Share not supported here");
                    }
                } catch (error) {
                    showToast("Could not copy the link");
                }
            });
        }

        if (saveBtn) {
            saveBtn.addEventListener("click", () => {
                saved = !saved;
                saveBtn.classList.toggle("saved", saved);
                showToast(saved ? "Saved to collection" : "Removed from collection");
            });
        }

        updateLikeState();
    });

    document.querySelectorAll(".story-card").forEach((story) => {
        story.addEventListener("click", () => {
            document.querySelectorAll(".story-card").forEach((item) => {
                item.classList.remove("active");
            });
            story.classList.add("active");
            showToast(story.textContent.trim() + " selected");
        });
    });

    document.querySelectorAll(".follow-btn").forEach((button) => {
        button.addEventListener("click", () => {
            const isFollowing = button.classList.toggle("is-following");
            button.textContent = isFollowing ? "Following" : "Follow";
            showToast(isFollowing ? "Now following" : "Unfollowed");
        });
    });

    setActiveNav();
});