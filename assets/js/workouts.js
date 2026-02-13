// Dados dos treinos
const workoutsData = [
    {
        day: "Segunda - Quadríceps",
        icon: "🦵",
        exercises: [
            {
                name: "Agachamento Livre",
                sets: "4 séries de 6–8 repetições",
                image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=agachamento+livre+como+fazer"
            },
            {
                name: "Leg Press",
                sets: "3 séries de 8–10 repetições",
                image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=leg+press+execução+correta"
            },
            {
                name: "Cadeira Extensora",
                sets: "3 séries de 10–12 repetições",
                image: "https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=cadeira+extensora+quadriceps"
            },
            {
                name: "Afundo",
                sets: "3 séries de 8 cada perna",
                image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=afundo+exercicio+como+fazer"
            },
            {
                name: "Panturrilha",
                sets: "4 séries de 12–15 repetições",
                image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=treino+panturrilha+academia"
            }
        ]
    },
    {
        day: "Terça - Peito + Tríceps",
        icon: "💪",
        exercises: [
            {
                name: "Supino Reto",
                sets: "4 séries de 6–8 repetições",
                image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=supino+reto+barra+técnica"
            },
            {
                name: "Supino Inclinado",
                sets: "3 séries de 8–10 repetições",
                image: "https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=supino+inclinado+halter"
            },
            {
                name: "Voador (Peck Deck)",
                sets: "3 séries de 12 repetições",
                image: "https://images.unsplash.com/photo-1584863231364-2edc166de576?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=voador+peito+peck+deck"
            },
            {
                name: "Cross Over Alta",
                sets: "3 séries de 12 repetições",
                image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=crossover+peito+pegada+alta"
            },
            {
                name: "Tríceps Corda",
                sets: "4 séries de 10–12 repetições",
                image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=triceps+corda+polia"
            }
        ]
    },
    {
        day: "Quarta - Costas + Ombro",
        icon: "🏋️",
        exercises: [
            {
                name: "Puxada Frente",
                sets: "4 séries de 8–10 repetições",
                image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=puxada+frente+costas"
            },
            {
                name: "Remada Unilateral",
                sets: "3 séries de 10 repetições",
                image: "https://images.unsplash.com/photo-1583454155184-870a1f63aecc?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=remada+unilateral+halter"
            },
            {
                name: "Remada Curvada",
                sets: "3 séries de 8 repetições",
                image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=remada+curvada+barra"
            },
            {
                name: "Desenvolvimento Halter",
                sets: "3 séries de 8–10 repetições",
                image: "https://images.unsplash.com/photo-1584466977773-e625c37cdd50?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=desenvolvimento+ombro+halter"
            },
            {
                name: "Elevação Lateral",
                sets: "3 séries de 12 repetições",
                image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=elevação+lateral+ombro"
            },
            {
                name: "Voador Invertido",
                sets: "3 séries de 12 repetições",
                image: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=voador+invertido+ombro+posterior"
            }
        ]
    },
    {
        day: "Quinta - Bíceps + Core",
        icon: "💪",
        exercises: [
            {
                name: "Rosca Direta",
                sets: "3 séries de 8–10 repetições",
                image: "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=rosca+direta+barra+biceps"
            },
            {
                name: "Rosca Alternada",
                sets: "3 séries de 10 repetições",
                image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=rosca+alternada+halter+biceps"
            },
            {
                name: "Rosca Concentrada",
                sets: "3 séries de 12 repetições",
                image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=rosca+concentrada+técnica"
            },
            {
                name: "Prancha",
                sets: "3 séries de 40–60 segundos",
                image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=prancha+isométrica+abdominal"
            },
            {
                name: "Abdominal Infra",
                sets: "3 séries de 12–15 repetições",
                image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=abdominal+infra+como+fazer"
            }
        ]
    },
    {
        day: "Sexta - Posterior",
        icon: "🦵",
        exercises: [
            {
                name: "Terra Romeno",
                sets: "4 séries de 6–8 repetições",
                image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=levantamento+terra+romeno"
            },
            {
                name: "Mesa Flexora",
                sets: "3 séries de 10 repetições",
                image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=mesa+flexora+posterior"
            },
            {
                name: "Cadeira Flexora",
                sets: "3 séries de 12 repetições",
                image: "https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=cadeira+flexora+exercício"
            },
            {
                name: "Glúteo Máquina",
                sets: "3 séries de 12 repetições",
                image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=gluteo+coice+maquina"
            },
            {
                name: "Panturrilha",
                sets: "4 séries de 12–15 repetições",
                image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=300&fit=crop",
                videoUrl: "https://www.youtube.com/results?search_query=treino+panturrilha+academia"
            }
        ]
    }
];

// Renderizar treinos
function renderWorkouts() {
    const container = document.getElementById('workouts-container');
    if (!container) return;

    container.innerHTML = workoutsData.map(workout => `
        <div class="workout-accordion">
            <div class="accordion-header" onclick="toggleAccordion(this)">
                <div class="accordion-title">
                    <span>${workout.icon}</span>
                    <span>${workout.day}</span>
                </div>
                <span class="accordion-icon">▼</span>
            </div>
            <div class="accordion-content">
                ${workout.exercises.map(exercise => `
                    <div class="exercise-card">
                        <img src="${exercise.image}" alt="${exercise.name}" class="exercise-image">
                        <div class="exercise-info">
                            <div class="exercise-title">${exercise.name}</div>
                            <div class="exercise-sets">${exercise.sets}</div>
                        </div>
                        <a href="${exercise.videoUrl}" target="_blank" class="exercise-link">
                            ▶️ Ver Tutorial
                        </a>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// Chamar ao carregar a página
document.addEventListener('DOMContentLoaded', renderWorkouts);
