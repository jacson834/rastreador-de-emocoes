        // Configuração inicial
        const DEFAULT_EMOTIONS = {
            'feliz': { emoji: '😀', type: 'positive', isCustom: false },
            'triste': { emoji: '😢', type: 'negative', isCustom: false },
            'irritado': { emoji: '😡', type: 'negative', isCustom: false },
            'calmo': { emoji: '😌', type: 'positive', isCustom: false },
            'ansioso': { emoji: '😰', type: 'negative', isCustom: false },
            'cansado': { emoji: '😴', type: 'neutral', isCustom: false },
            'surpreso': { emoji: '😲', type: 'neutral', isCustom: false },
            'amoroso': { emoji: '😍', type: 'positive', isCustom: false }
        };

        const journalPrompts = {
            positive: [
                "O que contribuiu para este sentimento positivo?",
                "Como você pode cultivar mais deste sentimento no futuro?",
                "Descreva um detalhe específico deste momento que te fez sorrir.",
                "Quem compartilhou este momento com você?",
            ],
            negative: [
                "Qual foi o gatilho para este sentimento?",
                "Existe algo que você possa fazer para aliviar este sentimento agora?",
                "O que este sentimento está tentando te dizer?",
                "Como você descreveria essa emoção para um amigo?",
            ],
            neutral: [
                "O que está ocupando seus pensamentos neste momento?",
                "Descreva o ambiente ao seu redor.",
                "Qual é a principal tarefa ou foco do seu dia hoje?",
            ],
            general: [
                "O que está mais presente em sua mente agora?",
                "Descreva um som, um cheiro ou uma visão do seu momento atual.",
                "Se você pudesse dar um título para o seu dia até agora, qual seria?",
            ]
        };

        const achievements = {
            FIRST_ENTRY: { title: 'Primeiro Passo', description: 'Fez seu primeiro registro emocional.', icon: '🎉' },
            WEEK_STREAK: { title: 'Semana Consistente', description: 'Manteve uma sequência de 7 dias de registros.', icon: '🗓️' },
            TEN_NOTES: { title: 'Mestre da Reflexão', description: 'Escreveu observações em 10 registros.', icon: '✍️' },
            FIVE_EMOTIONS: { title: 'Explorador Emocional', description: 'Registrou 5 tipos de emoções diferentes.', icon: '🧭' },
            TEN_POSITIVE: { title: 'Otimista', description: 'Registrou 10 emoções positivas.', icon: '☀️' },
            FIVE_TAGS: { title: 'Organizador', description: 'Usou 5 tags diferentes para categorizar seus registros.', icon: '🏷️' },
            FIVE_IMAGES: { title: 'Fotógrafo de Memórias', description: 'Anexou 5 imagens aos seus registros.', icon: '📸' }
        };

        const EMOTIONS_KEY = 'emoTracker_emotions';
        const HISTORY_KEY = 'emoTracker_history';
        const COLOR_MAP_KEY = 'emoTracker_colorMap';
        const REMINDER_SETTINGS_KEY = 'emoTracker_reminderSettings';
        const UNLOCKED_ACHIEVEMENTS_KEY = 'emoTracker_unlockedAchievements';
        const PERSONAL_GOALS_KEY = 'emoTracker_personalGoals';

        let emotions;
        let colorMap;
        let emotionHistory;
        let unlockedAchievements;
        let personalGoals;
        let selectedEmotion = null;
        let currentFilter = 'all'; // 'all', 'positive', 'negative'
        let currentSort = 'newest'; // 'newest', 'oldest'
        let selectedTagFilter = null;
        let currentSearchTerm = '';
        let chart = null;
        let entryToEditId = null;
        let newlyAddedEntryId = null;
        let reportChart = null;
        let tagAnalysisChart = null;
        let personalGoalsChart = null;
        let reminderInterval = null;

        let calendarDate = new Date();


        // Elementos DOM
        const emotionGrid = document.getElementById('emotionGrid');
        const emotionNote = document.getElementById('emotionNote');
        const saveEmotionBtn = document.getElementById('saveEmotion');
        const historyList = document.getElementById('historyList');
        const themeToggle = document.getElementById('themeToggle');
        const newEntryBtn = document.getElementById('newEntryBtn');
        const exportDataBtn = document.getElementById('exportData');
        const exportModal = document.getElementById('exportModal');
        const closeModalBtns = document.querySelectorAll('.close-modal');
        const exportJSONBtn = document.getElementById('exportJSON');
        const exportCSVBtn = document.getElementById('exportCSV');
        const filterAllBtn = document.getElementById('filterAll');
        const filterPositiveBtn = document.getElementById('filterPositive');
        const filterNegativeBtn = document.getElementById('filterNegative');
        const sortNewestBtn = document.getElementById('sortNewest');
        const sortOldestBtn = document.getElementById('sortOldest');
        const totalRecordsEl = document.getElementById('totalRecords');
        const commonEmotionEl = document.getElementById('commonEmotion');
        const streakCounterEl = document.getElementById('streakCount');
        const editModal = document.getElementById('editModal');
        const editEmotionGrid = document.getElementById('editEmotionGrid');
        const editEmotionNote = document.getElementById('editEmotionNote');
        const saveEditBtn = document.getElementById('saveEditBtn');
        const calendarGrid = document.getElementById('calendarGrid');
        const currentMonthYearEl = document.getElementById('currentMonthYear');
        const prevMonthBtn = document.getElementById('prevMonthBtn');
        const nextMonthBtn = document.getElementById('nextMonthBtn');
        const restoreFile = document.getElementById('restoreFile');
        const restoreBtn = document.getElementById('restoreBtn');
        const zenToggle = document.getElementById('zenToggle');
        const reportGenBtn = document.getElementById('reportGenBtn');
        const reportModal = document.getElementById('reportModal');
        const reportPeriod = document.getElementById('reportPeriod');
        const reportPreview = document.getElementById('reportPreview');
        const printReportBtn = document.getElementById('printReportBtn');
        const emailReportBtn = document.getElementById('emailReportBtn');
        const manageEmotionsBtn = document.getElementById('manageEmotionsBtn');
        const manageEmotionsModal = document.getElementById('manageEmotionsModal');
        const addEmotionForm = document.getElementById('addEmotionForm');
        const emotionsManagementList = document.getElementById('emotionsManagementList');
        const reminderTime = document.getElementById('reminderTime');
        const toggleReminderBtn = document.getElementById('toggleReminderBtn');
        const reminderStatus = document.getElementById('reminderStatus');
        const reviewToggleBtn = document.getElementById('reviewToggleBtn');
        const reviewModal = document.getElementById('reviewModal');
        const reviewContent = document.getElementById('reviewContent');
        const showAnotherReviewBtn = document.getElementById('showAnotherReviewBtn');
        const historySearch = document.getElementById('historySearch');
        const emotionTags = document.getElementById('emotionTags');
        const editEmotionTags = document.getElementById('editEmotionTags');
        const emotionImage = document.getElementById('emotionImage');
        const imagePreviewContainer = document.getElementById('imagePreviewContainer');
        const imagePreview = document.getElementById('imagePreview');
        const removeImageBtn = document.getElementById('removeImageBtn');
        const editEmotionImage = document.getElementById('editEmotionImage');
        const editImagePreviewContainer = document.getElementById('editImagePreviewContainer');
        const editImagePreview = document.getElementById('editImagePreview');
        const removeEditImageBtn = document.getElementById('removeEditImageBtn');
        const imageViewerModal = document.getElementById('imageViewerModal');
        const fullImageView = document.getElementById('fullImageView');
        const tagFiltersContainer = document.getElementById('tagFiltersContainer');
        const guidedJournalBtn = document.getElementById('guidedJournalBtn');
        const achievementsList = document.getElementById('achievementsList');
        const tagAnalysisContainer = document.getElementById('tagAnalysisContainer');
        const personalGoalsChartContainer = document.getElementById('personalGoalsChartContainer');
        const managePersonalGoalsBtn = document.getElementById('managePersonalGoalsBtn');
        const managePersonalGoalsModal = document.getElementById('managePersonalGoalsModal');
        const addPersonalGoalForm = document.getElementById('addPersonalGoalForm');
        const personalGoalsList = document.getElementById('personalGoalsList');
        const personalGoalsManagementList = document.getElementById('personalGoalsManagementList');
        const toastContainer = document.createElement('div');

        // Inicialização
        document.addEventListener('DOMContentLoaded', function() {
            initData();
            initTheme();
            initZenMode();
            initReminders();

            document.body.appendChild(toastContainer);
            toastContainer.id = 'toastContainer';

            // Render initial UI
            populateEmotionGrid();
            populateEditModalEmotions();
            setupEventListeners();
            refreshAllUI();
        });

        // Configurar listeners de eventos
        function setupEventListeners() {
            // Event delegation for emotion selection
            emotionGrid.addEventListener('click', function(event) {
                const targetBtn = event.target.closest('.emotion-btn');
                if (targetBtn) {
                    emotionGrid.querySelectorAll('.emotion-btn').forEach(b => b.classList.remove('selected'));
                    targetBtn.classList.add('selected');
                    selectedEmotion = targetBtn.getAttribute('data-emotion');
                }
            });
            // Salvar emoção
            saveEmotionBtn.addEventListener('click', saveEmotion);

            // Alternar tema
            themeToggle.addEventListener('click', toggleTheme);

            // Alternar Modo Zen
            zenToggle.addEventListener('click', toggleZenMode);

            // Botão flutuante para nova entrada
            newEntryBtn.addEventListener('click', function() {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });

            // --- Modal Logic ---
            function openModal() { exportModal.style.display = 'flex'; }
            function closeModal() { exportModal.style.display = 'none'; }

            // Exportar dados
            exportDataBtn.addEventListener('click', openModal);
            closeModalBtns.forEach(btn => btn.addEventListener('click', closeModal));

            exportJSONBtn.addEventListener('click', function() {
                exportData('json');
                closeModal();
            });

            exportCSVBtn.addEventListener('click', function() {
                exportData('csv');
                closeModal();
            });

            // Filtros
            filterAllBtn.addEventListener('click', function() {
                currentFilter = 'all';
                renderHistory();
            });

            filterPositiveBtn.addEventListener('click', function() {
                currentFilter = 'positive';
                renderHistory();
            });

            filterNegativeBtn.addEventListener('click', function() {
                currentFilter = 'negative';
                renderHistory();
            });

            // Ordenação
            sortNewestBtn.addEventListener('click', () => {
                currentSort = 'newest';
                renderHistory();
            });
            sortOldestBtn.addEventListener('click', () => {
                currentSort = 'oldest';
                renderHistory();
            });

            // Ações do histórico (Editar/Excluir)
            historyList.addEventListener('click', handleHistoryActions);

            // Salvar edição
            saveEditBtn.addEventListener('click', saveEditedEntry);

            // Fechar modal de edição
            editModal.querySelectorAll('.close-modal').forEach(btn => {
                btn.addEventListener('click', () => {
                    editModal.style.display = 'none';
                });
            });

            // Fechar modal clicando fora
            window.addEventListener('click', function(event) {
                if (event.target === exportModal) { closeModal(); }
                if (event.target === editModal) { editModal.style.display = 'none'; }
                if (event.target === reportModal) { reportModal.style.display = 'none'; }
                if (event.target === manageEmotionsModal) { manageEmotionsModal.style.display = 'none'; }
                if (event.target === reviewModal) { reviewModal.style.display = 'none'; }
                if (event.target === managePersonalGoalsModal) { managePersonalGoalsModal.style.display = 'none'; }
            });

            // Navegação do calendário
            nextMonthBtn.addEventListener('click', () => {
                calendarDate.setMonth(calendarDate.getMonth() + 1);
                renderCalendar();
            });

            prevMonthBtn.addEventListener('click', () => {
                calendarDate.setMonth(calendarDate.getMonth() - 1);
                renderCalendar();
            });

            // Restaurar dados
            restoreBtn.addEventListener('click', handleRestore);

            // --- Report Logic ---
            reportGenBtn.addEventListener('click', () => {
                reportModal.style.display = 'flex';
            });

            reportModal.querySelector('.close-modal').addEventListener('click', () => {
                reportModal.style.display = 'none';
            });

            reportPeriod.addEventListener('change', generateReport);

            printReportBtn.addEventListener('click', printReport);

            emailReportBtn.addEventListener('click', emailReport);

            // --- Custom Emotions Logic ---
            manageEmotionsBtn.addEventListener('click', () => {
                renderManageEmotionsList();
                manageEmotionsModal.style.display = 'flex';
            });

            manageEmotionsModal.querySelector('.close-modal').addEventListener('click', () => {
                manageEmotionsModal.style.display = 'none';
            });

            addEmotionForm.addEventListener('submit', handleAddCustomEmotion);

            emotionsManagementList.addEventListener('click', handleDeleteCustomEmotion);

            // --- Daily Reminder Logic ---
            toggleReminderBtn.addEventListener('click', handleToggleReminder);

            // --- Review Mode Logic ---
            reviewToggleBtn.addEventListener('click', () => {
                showRandomEntry();
                reviewModal.style.display = 'flex';
            });

            reviewModal.querySelector('.close-modal').addEventListener('click', () => {
                reviewModal.style.display = 'none';
            });

            showAnotherReviewBtn.addEventListener('click', showRandomEntry);

            historySearch.addEventListener('input', () => {
                currentSearchTerm = historySearch.value.trim().toLowerCase();
                renderHistory();
            });

            tagFiltersContainer.addEventListener('click', (event) => {
                if (event.target.classList.contains('btn')) {
                    selectedTagFilter = event.target.dataset.tag === 'all' ? null : event.target.dataset.tag;
                    renderHistory();
                }
            });

            tagAnalysisContainer.addEventListener('change', (event) => {
                if (event.target.id === 'tagAnalysisSelect') {
                    renderTagAnalysisChart(event.target.value);
                }
            });

            // --- Personal Goals Logic ---
            managePersonalGoalsBtn.addEventListener('click', () => {
                renderPersonalGoalsManagementList();
                managePersonalGoalsModal.style.display = 'flex';
            });

            managePersonalGoalsModal.querySelector('.close-modal').addEventListener('click', () => {
                managePersonalGoalsModal.style.display = 'none';
            });

            addPersonalGoalForm.addEventListener('submit', handleAddPersonalGoal);
            personalGoalsManagementList.addEventListener('click', handleDeletePersonalGoal);
            personalGoalsList.addEventListener('click', handleCompletePersonalGoal);


            // --- Guided Journaling ---
            guidedJournalBtn.addEventListener('click', handleGuidedJournal);

            // --- Image Handling Logic ---
            emotionImage.addEventListener('change', (e) => handleImagePreview(e, imagePreview, imagePreviewContainer));
            removeImageBtn.addEventListener('click', () => removeImagePreview(imagePreview, imagePreviewContainer, emotionImage));
            
            editEmotionImage.addEventListener('change', (e) => handleImagePreview(e, editImagePreview, editImagePreviewContainer));
            removeEditImageBtn.addEventListener('click', () => removeImagePreview(editImagePreview, editImagePreviewContainer, editEmotionImage));

            imageViewerModal.querySelector('.close-modal').addEventListener('click', () => {
                imageViewerModal.style.display = 'none';
            });


        }

        // Inicializar tema
        function initTheme() {
            const savedTheme = localStorage.getItem('theme') || 'light';
            document.documentElement.setAttribute('data-theme', savedTheme);
            themeToggle.textContent = savedTheme === 'light' ? '🌙' : '☀️';
        }

        // Alternar tema claro/escuro
        function toggleTheme() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            themeToggle.textContent = newTheme === 'light' ? '🌙' : '☀️';
        }

        // --- Zen Mode Logic ---
        function updateZenModeUI(isZen) {
            if (isZen) {
                zenToggle.innerHTML = '📖';
                zenToggle.setAttribute('aria-label', 'Sair do Modo Zen');
            } else {
                zenToggle.innerHTML = '🧘';
                zenToggle.setAttribute('aria-label', 'Entrar no Modo Zen');
            }
        }

        function initZenMode() {
            const isZen = localStorage.getItem('zenMode') === 'true';
            if (isZen) document.body.classList.add('zen-mode-active');
            updateZenModeUI(isZen);
        }

        // --- Data Management ---
        function initData() {
            // Load emotions
            const savedEmotions = localStorage.getItem(EMOTIONS_KEY);
            emotions = savedEmotions ? JSON.parse(savedEmotions) : { ...DEFAULT_EMOTIONS };

            // Load color map
            const savedColorMap = localStorage.getItem(COLOR_MAP_KEY);
            colorMap = savedColorMap ? JSON.parse(savedColorMap) : {
                'feliz': '#FFD166', 'triste': '#6D5DCA', 'irritado': '#EF476F',
                'calmo': '#06D6A0', 'ansioso': '#FF9E64', 'cansado': '#7A7A7A',
                'surpreso': '#B388EB', 'amoroso': '#FF70A6'
            };

            // Load unlocked achievements
            const savedAchievements = localStorage.getItem(UNLOCKED_ACHIEVEMENTS_KEY);
            unlockedAchievements = savedAchievements ? new Set(JSON.parse(savedAchievements)) : new Set();
            // Load history (with migration from old key)
            let historyData = localStorage.getItem(HISTORY_KEY);
            if (!historyData) {
                const oldHistoryData = localStorage.getItem('emotionHistory');
                if (oldHistoryData) {
                    historyData = oldHistoryData;
                    localStorage.setItem(HISTORY_KEY, historyData);
                    localStorage.removeItem('emotionHistory'); // Clean up old key
                }
            }
            emotionHistory = historyData ? JSON.parse(historyData) : [];

            // Load personal goals
            const savedPersonalGoals = localStorage.getItem(PERSONAL_GOALS_KEY);
            personalGoals = savedPersonalGoals ? JSON.parse(savedPersonalGoals) : [];
        }

        function saveEmotions() { localStorage.setItem(EMOTIONS_KEY, JSON.stringify(emotions)); }
        function saveColorMap() { localStorage.setItem(COLOR_MAP_KEY, JSON.stringify(colorMap)); }
        function saveHistory() { localStorage.setItem(HISTORY_KEY, JSON.stringify(emotionHistory)); }
        function saveUnlockedAchievements() { localStorage.setItem(UNLOCKED_ACHIEVEMENTS_KEY, JSON.stringify([...unlockedAchievements])); }

        function savePersonalGoals() { localStorage.setItem(PERSONAL_GOALS_KEY, JSON.stringify(personalGoals)); }
        function getColorForEmotion(emotionKey) {
            if (colorMap[emotionKey]) {
                return colorMap[emotionKey];
            }
            // Generate a random color for new custom emotions
            const newColor = `#${Math.floor(Math.random()*16777215).toString(16).padStart(6, '0')}`;
            colorMap[emotionKey] = newColor;
            saveColorMap();
            return newColor;
        }
        
        function toggleZenMode() {
            const isZen = document.body.classList.toggle('zen-mode-active');
            localStorage.setItem('zenMode', isZen);
            updateZenModeUI(isZen);
        }

        // Popula o grid principal de emoções
        function populateEmotionGrid() {
            emotionGrid.innerHTML = '';
            for (const emotion in emotions) {
                const btn = document.createElement('button');
                btn.className = 'emotion-btn';
                btn.dataset.emotion = emotion;
                btn.innerHTML = `
                    <span class="emotion-emoji">${emotions[emotion].emoji}</span>
                    <span class="emotion-label">${emotion}</span>
                `;
                emotionGrid.appendChild(btn);
            }
        }

        // Salvar emoção
        function saveEmotion() {
            if (!selectedEmotion) {
                alert('Por favor, selecione uma emoção.');
                return;
            }

            const imageUrl = imagePreview.src.startsWith('data:image') ? imagePreview.src : null;

            const tags = emotionTags.value.split(',')
                .map(tag => tag.trim())
                .filter(tag => tag !== '');

            const emotionEntry = {
                emotion: selectedEmotion,
                note: emotionNote.value,
                date: new Date().toISOString(),
                imageUrl: imageUrl,
                tags: tags
            };
            // Store the ID of the new entry to animate it
            newlyAddedEntryId = emotionEntry.date;

            emotionHistory.unshift(emotionEntry);
            saveHistory();

            // Limpar seleção
            emotionGrid.querySelectorAll('.emotion-btn').forEach(b => b.classList.remove('selected'));
            emotionNote.value = '';
            emotionTags.value = '';
            removeImagePreview(imagePreview, imagePreviewContainer, emotionImage);
            selectedEmotion = null;

            // Atualizar UI
            refreshAllUI();

            // Feedback visual
            saveEmotionBtn.textContent = 'Salvo! ✓';
            setTimeout(() => {
                saveEmotionBtn.textContent = 'Salvar emoção';
            }, 2000);
        }

        // Renderizar histórico
        function renderHistory() {
            let filteredHistory = emotionHistory;

            // 1. Aplicar filtro de tipo
            if (currentFilter !== 'all') {
                filteredHistory = filteredHistory.filter(entry => {
                    return emotions[entry.emotion] && emotions[entry.emotion].type === currentFilter;
                });
            }
            
            // 2. Aplicar filtro de busca
            if (currentSearchTerm) {
                filteredHistory = filteredHistory.filter(entry => 
                    entry.note && entry.note.toLowerCase().includes(currentSearchTerm)
                );
            }

            // 3. Aplicar filtro de tag
            if (selectedTagFilter) {
                filteredHistory = filteredHistory.filter(entry => 
                    entry.tags && entry.tags.includes(selectedTagFilter)
                );
            }
            
            // 3. Aplicar ordenação
            let sortedHistory = [...filteredHistory]; // Criar cópia para não mutar o original
            if (currentSort === 'newest') {
                sortedHistory.sort((a, b) => new Date(b.date) - new Date(a.date));
            } else { // 'oldest'
                sortedHistory.sort((a, b) => new Date(a.date) - new Date(b.date));
            }
            
            renderTagFilters();

            // 4. Renderizar
            historyList.innerHTML = '';
            if (sortedHistory.length === 0) {
                historyList.innerHTML = '<p class="history-list-empty">Nenhum registro encontrado.</p>';
                return;
            }
            
            sortedHistory.forEach(entry => {
                const emotionData = emotions[entry.emotion] || { emoji: '❓', type: 'neutral' }; // Fallback for deleted emotions
                const date = new Date(entry.date);
                const formattedDate = date.toLocaleDateString('pt-BR', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                });
                
                const historyItem = document.createElement('div');
                historyItem.className = 'history-item';

                if (entry.date === newlyAddedEntryId) {
                    historyItem.classList.add('new-item-animation');
                }

                const noteText = entry.note ? entry.note.replace(/</g, "&lt;").replace(/>/g, "&gt;") : '<i>Sem observações</i>';
                const tagsHTML = entry.tags && entry.tags.length > 0 
                    ? `<ul class="tag-list">${entry.tags.map(tag => `<li class="tag-item">${tag}</li>`).join('')}</ul>` 
                    : '';

                const imageHTML = entry.imageUrl ? `<img src="${entry.imageUrl}" alt="Anexo" class="history-item-image" data-full-image="${entry.imageUrl}">` : '';
                const highlightedNote = highlightSearchTerm(noteText, currentSearchTerm);

                historyItem.innerHTML = `
                    <div class="history-emoji">${emotionData.emoji}</div>
                    <div class="history-content">
                        <div class="history-date">${formattedDate}</div>
                        <div class="history-note">${highlightedNote}</div>
                        ${tagsHTML}
                        ${imageHTML}
                    </div>
                    <div class="history-actions">
                        <button class="edit-btn" data-id="${entry.date}" aria-label="Editar registro">✏️</button>
                        <button class="delete-btn" data-id="${entry.date}" aria-label="Excluir registro">🗑️</button>
                    </div>
                `;
                
                historyList.appendChild(historyItem);
            });

            // Reset the ID after rendering so it doesn't animate again on filter/sort
            newlyAddedEntryId = null;
        }

        function highlightSearchTerm(text, term) {
            if (!term || typeof text !== 'string') return text;
            const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(`(${escapedTerm})`, 'gi');
            return text.replace(regex, '<mark>$1</mark>');
        }

        // Lidar com ações de editar/excluir no histórico
        function handleHistoryActions(event) {
            const target = event.target;
            if (!target) return;

            const button = target.closest('button');
            if (button) {
                const id = button.dataset.id;
                if (button.classList.contains('delete-btn')) {
                    deleteEntry(id);
                } else if (button.classList.contains('edit-btn')) {
                    openEditModal(id);
                }
            } else if (target.classList.contains('history-item-image')) {
                openImageViewer(target.dataset.fullImage);
            }
        }

        // Excluir um registro
        function deleteEntry(id) {
            if (confirm('Tem certeza que deseja excluir este registro?')) {
                emotionHistory = emotionHistory.filter(entry => entry.date !== id);
                saveHistory();
                
                refreshAllUI();
            }
        }

        // Popular o grid de emoções no modal de edição
        function populateEditModalEmotions() {
            editEmotionGrid.innerHTML = '';
            for (const emotion in emotions) {
                const btn = document.createElement('button');
                btn.className = 'emotion-btn';
                btn.dataset.emotion = emotion;
                btn.innerHTML = `
                    <span class="emotion-emoji">${emotions[emotion].emoji}</span>
                    <span class="emotion-label">${emotion}</span>
                `;
                editEmotionGrid.appendChild(btn);
            }

            editEmotionGrid.addEventListener('click', function(e) {
                const targetBtn = e.target.closest('.emotion-btn');
                if (targetBtn) {
                    editEmotionGrid.querySelectorAll('.emotion-btn').forEach(b => b.classList.remove('selected'));
                    targetBtn.classList.add('selected');
                }
            });
        }

        // Abrir e popular o modal de edição
        function openEditModal(id) {
            entryToEditId = id;
            const entry = emotionHistory.find(e => e.date === id);
            if (!entry) return;

            // Preencher nota
            editEmotionNote.value = entry.note;

            // Preencher tags
            editEmotionTags.value = entry.tags ? entry.tags.join(', ') : '';

            // Selecionar emoção
            editEmotionGrid.querySelectorAll('.emotion-btn').forEach(btn => {
                btn.classList.remove('selected');
                if (btn.dataset.emotion === entry.emotion) {
                    btn.classList.add('selected');
                }
            });

            // Preencher imagem
            if (entry.imageUrl) {
                editImagePreview.src = entry.imageUrl;
                editImagePreviewContainer.style.display = 'block';
            } else {
                removeImagePreview(editImagePreview, editImagePreviewContainer, editEmotionImage);
            }

            // Exibir modal
            editModal.style.display = 'flex';
        }

        // Salvar o registro editado
        function saveEditedEntry() {
            const selectedEmotionBtn = editEmotionGrid.querySelector('.emotion-btn.selected');
            if (!selectedEmotionBtn) {
                alert('Por favor, selecione uma emoção.');
                return;
            }

            const newEmotion = selectedEmotionBtn.dataset.emotion;
            const newNote = editEmotionNote.value;
            const newImageUrl = editImagePreview.src.startsWith('data:image') ? editImagePreview.src : null;
            const newTags = editEmotionTags.value.split(',')
                .map(tag => tag.trim())
                .filter(tag => tag !== '');

            const entryIndex = emotionHistory.findIndex(e => e.date === entryToEditId);
            if (entryIndex > -1) {
                emotionHistory[entryIndex].emotion = newEmotion;
                emotionHistory[entryIndex].note = newNote;
                emotionHistory[entryIndex].imageUrl = newImageUrl;
                emotionHistory[entryIndex].tags = newTags;
                saveHistory();
            }

            editModal.style.display = 'none';
            entryToEditId = null;
            
            refreshAllUI();
        }

        // Atualizar estatísticas
        function updateStats() {
            // Total de registros
            totalRecordsEl.textContent = emotionHistory.length;
            
            // Emoção mais comum
            if (emotionHistory.length > 0) {
                const emotionCount = {};
                emotionHistory.forEach(entry => {
                    emotionCount[entry.emotion] = (emotionCount[entry.emotion] || 0) + 1;
                });
                
                let mostCommonEmotion = '';
                let maxCount = 0;
                
                for (const emotion in emotionCount) {
                    if (emotionCount[emotion] > maxCount) {
                        mostCommonEmotion = emotion;
                        maxCount = emotionCount[emotion];
                    }
                }
                
                commonEmotionEl.innerHTML = `<span class="emotion-emoji" style="font-size: 1.5rem; margin-right: 5px;">${emotions[mostCommonEmotion].emoji}</span> ${mostCommonEmotion}`;
            } else {
                commonEmotionEl.textContent = '-';
            }
            
            // Atualizar gráfico
            updateChart();
        }

        // Atualizar gráfico
        function updateChart() {
            const ctx = document.getElementById('emotionChart').getContext('2d');
            
            // Contar emoções
            const emotionCount = {};
            for (const emotion in emotions) {
                emotionCount[emotion] = 0;
            }
            
            emotionHistory.forEach(entry => {
                if (emotions[entry.emotion]) {
                    emotionCount[entry.emotion]++;
                }
            });
            
            // Preparar dados para o gráfico
            const labels = [];
            const data = [];
            const backgroundColors = [];
            
            for (const emotion in emotionCount) {
                labels.push(emotion);
                data.push(emotionCount[emotion]);
                backgroundColors.push(getColorForEmotion(emotion));
            }
            
            // Destruir gráfico anterior se existir
            if (chart) {
                chart.destroy();
            }
            
            // Criar novo gráfico
            chart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Frequência de Emoções',
                        data: data,
                        backgroundColor: backgroundColors,
                        borderColor: backgroundColors.map(color => color.replace('0.8', '1')),
                        borderWidth: 1,
                        borderRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                precision: 0
                            }
                        }
                    },
                    plugins: {
                        legend: {
                            display: false
                        }
                    }
                }
            });
        }

        function calculateStreak() {
            if (emotionHistory.length === 0) return 0;
            // Get unique days with entries, represented as timestamps at midnight
            const entryDays = new Set(
                emotionHistory.map(entry => new Date(entry.date).setHours(0, 0, 0, 0))
            );

            let streak = 0;
            let currentDate = new Date();
            currentDate.setHours(0, 0, 0, 0);

            // If there's no entry for today, the streak might have ended yesterday.
            // So we start checking from yesterday.
            if (!entryDays.has(currentDate.getTime())) {
                currentDate.setDate(currentDate.getDate() - 1);
            }

            // Count backwards day by day as long as we find an entry
            while (entryDays.has(currentDate.getTime())) {
                streak++;
                // Move to the previous day
                currentDate.setDate(currentDate.getDate() - 1);
            }
            return streak;
        }

        // Atualizar contador de dias consecutivos
        function updateStreakCounter() {
            const streak = calculateStreak();
            streakCounterEl.textContent = `${streak} ${streak === 1 ? 'dia' : 'dias'}`;
        }

        // Exportar dados
        function exportData(format) {
            if (emotionHistory.length === 0) {
                alert('Não há dados para exportar.');
                return;
            }
            
            let dataStr;
            let fileType;
            let fileName;
            
            if (format === 'json') {
                const backupData = {
                    version: 2,
                    emotions: emotions,
                    history: emotionHistory,
                    colorMap: colorMap,
                    achievements: [...unlockedAchievements],
                    personalGoals: personalGoals
                };
                dataStr = JSON.stringify(backupData, null, 2);
                fileType = 'application/json';
                fileName = 'emotion-data.json';
            } else if (format === 'csv') {
                // Criar cabeçalho CSV
                let csv = 'Data,Emoção,Emoji,Tipo,Observações,Tags,Imagem Anexada\n';
                
                emotionHistory.forEach(entry => {
                    const emotionData = emotions[entry.emotion];
                    const date = new Date(entry.date).toLocaleString('pt-BR');
                    const escapedNote = entry.note ? `"${entry.note.replace(/"/g, '""')}"` : '';
                    const tags = entry.tags ? `"${entry.tags.join(', ')}"` : '';
                    const hasImage = entry.imageUrl ? 'Sim' : 'Não';
                    
                    csv += `${date},${entry.emotion},${emotionData.emoji},${emotionData.type},${escapedNote},${tags},${hasImage}\n`;
                });
                
                dataStr = csv;
                fileType = 'text/csv';
                fileName = 'emotion-data.csv';
            }
            
            // Criar blob e link para download
            const blob = new Blob([dataStr], { type: fileType });
            const url = URL.createObjectURL(blob);
            
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            
            // Limpar
            setTimeout(() => {
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            }, 100);
        }

        function renderCalendar() {
            const year = calendarDate.getFullYear();
            const month = calendarDate.getMonth();

            currentMonthYearEl.textContent = new Date(year, month).toLocaleDateString('pt-BR', {
                month: 'long',
                year: 'numeric'
            });

            const firstDayOfMonth = new Date(year, month, 1).getDay();
            const daysInMonth = new Date(year, month + 1, 0).getDate();

            calendarGrid.innerHTML = '';

            const dailyMoods = getDailyMoodScores();
            const scores = Object.values(dailyMoods).map(d => Math.abs(d.score));
            const maxAbsScore = Math.max(...scores, 1); // Avoid division by zero, minimum is 1

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            // Dias do mês anterior para preencher o início
            const prevMonthDays = new Date(year, month, 0).getDate();
            for (let i = firstDayOfMonth; i > 0; i--) {
                const dayCell = document.createElement('div');
                dayCell.className = 'calendar-day other-month';
                dayCell.innerHTML = `<div class="day-number">${prevMonthDays - i + 1}</div>`;
                calendarGrid.appendChild(dayCell);
            }

            // Dias do mês atual
            for (let day = 1; day <= daysInMonth; day++) {
                const dayCell = document.createElement('div');
                dayCell.className = 'calendar-day';

                const thisDate = new Date(year, month, day);
                if (thisDate.getTime() === today.getTime()) {
                    dayCell.classList.add('is-today');
                }

                dayCell.innerHTML = `<div class="day-number">${day}</div>`;

                const dayKey = thisDate.toISOString().split('T')[0];
                if (dailyMoods[dayKey]) {
                    const mood = dailyMoods[dayKey];
                    const color = getHeatmapColor(mood.score, maxAbsScore);
                    dayCell.style.backgroundColor = color;
                    dayCell.title = `${mood.count} registro(s), Pontuação de humor: ${mood.score}`;
                }

                calendarGrid.appendChild(dayCell);
            }
        }

        function generateAndRenderInsights() {
            const insightsList = document.getElementById('insightsList');
            insightsList.innerHTML = '';
            const insights = [];
            const MIN_ENTRIES_FOR_INSIGHT = 5;

            if (emotionHistory.length < MIN_ENTRIES_FOR_INSIGHT) {
                insightsList.innerHTML = '<p class="history-list-empty" style="padding: 10px 0;">Continue registrando para receber insights sobre seus padrões emocionais.</p>';
                return;
            }

            const weekDays = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];

            // Insight 1: Emoção mais comum em um dia da semana
            const dayOfWeekCounts = {};
            emotionHistory.forEach(entry => {
                const day = new Date(entry.date).getDay();
                if (!dayOfWeekCounts[day]) {
                    dayOfWeekCounts[day] = {};
                }
                dayOfWeekCounts[day][entry.emotion] = (dayOfWeekCounts[day][entry.emotion] || 0) + 1;
            });

            for (const day in dayOfWeekCounts) {
                let totalEntriesForDay = 0;
                let mostCommonEmotion = null;
                let maxCount = 0;
                for (const emotion in dayOfWeekCounts[day]) {
                    const count = dayOfWeekCounts[day][emotion];
                    totalEntriesForDay += count;
                    if (count > maxCount) {
                        maxCount = count;
                        mostCommonEmotion = emotion;
                    }
                }

                if (totalEntriesForDay >= 3 && maxCount / totalEntriesForDay >= 0.5) {
                    insights.push(`Você tende a se sentir <strong>${mostCommonEmotion}</strong> ${emotions[mostCommonEmotion].emoji} com mais frequência na(s) <strong>${weekDays[day]}s</strong>.`);
                }
            }

            // Insight 2: Padrão de emoção por período do dia
            const timeOfDayCounts = {
                manha: { positive: 0, negative: 0, total: 0 }, // 5am - 12pm
                tarde: { positive: 0, negative: 0, total: 0 },   // 12pm - 6pm
                noite: { positive: 0, negative: 0, total: 0 }    // 6pm - 5am
            };

            emotionHistory.forEach(entry => {
                const hour = new Date(entry.date).getHours();
                const type = emotions[entry.emotion].type;
                let period = 'noite';
                if (hour >= 5 && hour < 12) period = 'manha';
                else if (hour >= 12 && hour < 18) period = 'tarde';
                
                if (type !== 'neutral') {
                    timeOfDayCounts[period][type]++;
                }
                timeOfDayCounts[period].total++;
            });

            for (const period in timeOfDayCounts) {
                const { positive, negative, total } = timeOfDayCounts[period];
                const totalTyped = positive + negative;
                if (total >= 3 && totalTyped > 0) {
                    if (positive / totalTyped >= 0.7) {
                        insights.push(`Suas <strong>${period}s</strong> costumam ser mais <strong>positivas</strong>.`);
                    } else if (negative / totalTyped >= 0.7) {
                        insights.push(`Suas <strong>${period}s</strong> costumam ser mais <strong>negativas</strong>.`);
                    }
                }
            }

            // Insight 3: Emotion-Tag Correlation
            const tagEmotionCounts = {};
            emotionHistory.forEach(entry => {
                if (entry.tags && entry.tags.length > 0) {
                    entry.tags.forEach(tag => {
                        if (!tagEmotionCounts[tag]) tagEmotionCounts[tag] = {};
                        tagEmotionCounts[tag][entry.emotion] = (tagEmotionCounts[tag][entry.emotion] || 0) + 1;
                    });
                }
            });

            for (const tag in tagEmotionCounts) {
                let totalEntriesForTag = 0;
                let mostCommonEmotionForTag = null;
                let maxCount = 0;
                for (const emotion in tagEmotionCounts[tag]) {
                    totalEntriesForTag += tagEmotionCounts[tag][emotion];
                    if (tagEmotionCounts[tag][emotion] > maxCount) {
                        maxCount = tagEmotionCounts[tag][emotion];
                        mostCommonEmotionForTag = emotion;
                    }
                }
                if (totalEntriesForTag >= 3 && maxCount / totalEntriesForTag >= 0.5) {
                    insights.push(`A tag <strong>#${tag}</strong> está frequentemente associada com a emoção <strong>${mostCommonEmotionForTag}</strong> ${emotions[mostCommonEmotionForTag].emoji}.`);
                }
            }

            renderTagAnalysisSection();

            // Renderizar insights
            if (insights.length > 0) {
                insights.forEach(text => {
                    const li = document.createElement('li');
                    li.className = 'insight-item';
                    li.innerHTML = `<span class="insight-icon">💡</span> <span>${text}</span>`;
                    insightsList.appendChild(li);
                });
            } else {
                insightsList.innerHTML = '<p class="history-list-empty" style="padding: 10px 0;">Nenhum padrão claro encontrado ainda. Continue registrando!</p>';
            }
        }

        function renderGoals() {
            const goalsList = document.getElementById('goalsList');
            goalsList.innerHTML = '';

            const currentStreak = calculateStreak();
            const totalEntries = emotionHistory.length;
            const hasPositive = emotionHistory.some(e => emotions[e.emotion].type === 'positive');
            const hasNote = emotionHistory.some(e => e.note && e.note.trim() !== '');

            const goals = [
                {
                    description: 'Registrar seu humor por 7 dias seguidos',
                    current: Math.min(currentStreak, 7),
                    target: 7
                },
                {
                    description: 'Fazer 10 registros de emoções',
                    current: Math.min(totalEntries, 10),
                    target: 10
                },
                {
                    description: 'Registrar sua primeira emoção positiva',
                    current: hasPositive ? 1 : 0,
                    target: 1
                },
                {
                    description: 'Deixar uma observação em um registro',
                    current: hasNote ? 1 : 0,
                    target: 1
                }
            ];

            goals.forEach(goal => {
                const progress = (goal.current / goal.target) * 100;
                const isCompleted = goal.current >= goal.target;

                const li = document.createElement('li');
                li.className = 'goal-item';
                if (isCompleted) {
                    li.classList.add('completed');
                }

                li.innerHTML = `
                    <div class="goal-info">
                        <span class="goal-icon">${isCompleted ? '✅' : '🎯'}</span>
                        <span>${goal.description}</span>
                    </div>
                    <div class="goal-progress">
                        <div class="goal-progress-bar-container">
                            <div class="goal-progress-bar" style="width: ${progress}%;"></div>
                        </div>
                        <span class="goal-progress-text">${goal.current} / ${goal.target}</span>
                    </div>
                `;
                goalsList.appendChild(li);
            });
        }

        function handleRestore() {
            const file = restoreFile.files[0];
            if (!file) {
                alert('Por favor, selecione um arquivo de backup.');
                return;
            }

            const reader = new FileReader();
            reader.onload = function(event) {
                try {
                    const data = JSON.parse(event.target.result);
                    let historyToRestore, emotionsToRestore, colorMapToRestore, achievementsToRestore, personalGoalsToRestore;

                    // Check for new backup format (v2)
                    if (data.version >= 2 && data.history && data.emotions) {
                        historyToRestore = data.history;
                        emotionsToRestore = data.emotions;
                        colorMapToRestore = data.colorMap || {}; // Handle backups without colormap
                        achievementsToRestore = data.achievements ? new Set(data.achievements) : new Set();
                        personalGoalsToRestore = data.personalGoals || [];
                    } else if (Array.isArray(data)) { // Handle old format
                        historyToRestore = data;
                        emotionsToRestore = { ...DEFAULT_EMOTIONS }; // Reset to default
                        colorMapToRestore = null; // Will be regenerated
                        achievementsToRestore = new Set();
                        alert('Backup antigo detectado. Suas emoções personalizadas não serão restauradas. As emoções serão redefinidas para o padrão.');
                    } else {
                        throw new Error('Formato de arquivo de backup inválido.');
                    }


                    if (confirm('Tem certeza que deseja restaurar os dados? Todos os seus dados atuais serão substituídos permanentemente.')) {
                        emotionHistory = historyToRestore;
                        emotions = emotionsToRestore;
                        unlockedAchievements = achievementsToRestore;
                        personalGoals = personalGoalsToRestore;
                        if (colorMapToRestore) colorMap = colorMapToRestore;
                        
                        saveHistory();
                        saveEmotions();
                        saveUnlockedAchievements();
                        savePersonalGoals();
                        saveColorMap();
                        
                        initData(); // Reload all data from localStorage to be safe
                        refreshAllUI();

                        exportModal.style.display = 'none';
                        alert('Dados restaurados com sucesso!');
                    }

                } catch (error) {
                    alert('Falha ao restaurar. O arquivo pode estar corrompido ou em um formato inválido.');
                    console.error('Restore error:', error);
                }
            };
            reader.onerror = function() {
                alert('Não foi possível ler o arquivo.');
            };
            reader.readAsText(file);
        }

        function refreshAllUI() {
            renderHistory();
            updateStats();
            populateEmotionGrid();
            populateEditModalEmotions();
            updateStreakCounter();
            renderTagFilters();
            renderCalendar();
            generateAndRenderInsights();
            renderGoals();
            renderPersonalGoalsChart();
            renderPersonalGoals();
            checkAndUnlockAchievements();
            renderAchievements();
        }

        // --- Report Functions ---
        function generateReport() {
            const period = reportPeriod.value;
            if (!period) return;

            // Destruir gráfico anterior se existir
            if (reportChart) {
                reportChart.destroy();
                reportChart = null;
            }

            const now = new Date();
            let startDate;
            let reportTitleText = '';

            switch (period) {
                case '7days':
                    startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6);
                    reportTitleText = 'Relatório dos Últimos 7 Dias';
                    break;
                case '30days':
                    startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 29);
                    reportTitleText = 'Relatório dos Últimos 30 Dias';
                    break;
                case 'currentMonth':
                    startDate = new Date(now.getFullYear(), now.getMonth(), 1);
                    reportTitleText = `Relatório de ${now.toLocaleDateString('pt-BR', { month: 'long' })}`;
                    break;
            }
            startDate.setHours(0, 0, 0, 0);

            const reportData = emotionHistory.filter(entry => new Date(entry.date) >= startDate);
            
            if (reportData.length === 0) {
                reportPreview.innerHTML = '<p class="history-list-empty">Nenhum registro encontrado para este período.</p>';
                printReportBtn.disabled = true;
                emailReportBtn.disabled = true;
                return;
            }

            // Stats
            const total = reportData.length;
            const emotionCount = {};
            reportData.forEach(entry => { 
                if(emotions[entry.emotion]) {
                    emotionCount[entry.emotion] = (emotionCount[entry.emotion] || 0) + 1;
                }
            });
            const mostCommon = Object.keys(emotionCount).reduce((a, b) => emotionCount[a] > emotionCount[b] ? a : b);

            // Process data for trend chart
            const trendData = {};
            reportData.forEach(entry => {
                const date = new Date(entry.date).toISOString().split('T')[0]; // YYYY-MM-DD
                if (!trendData[date]) {
                    trendData[date] = { positive: 0, negative: 0 };
                }
                const type = emotions[entry.emotion].type;
                if (type === 'positive') {
                    trendData[date].positive++;
                } else if (type === 'negative') {
                    trendData[date].negative++;
                }
            });

            // Build HTML
            let entriesHTML = '';
            reportData.forEach(entry => {
                const date = new Date(entry.date).toLocaleString('pt-BR');
                const note = entry.note ? entry.note.replace(/</g, "&lt;").replace(/>/g, "&gt;") : '<i>Sem observações</i>';
                entriesHTML += `
                    <div class="history-item">
                        <div class="history-emoji">${emotions[entry.emotion].emoji}</div>
                        <div class="history-content">
                            <div class="history-date">${date}</div>
                            <div class="history-note">${note}</div>
                        </div>
                    </div>
                `;
            });

            const reportHTML = `
                <div id="reportPrintWrapper">
                    <h3 class="report-title">${reportTitleText}</h3>
                    <p class="report-period">${startDate.toLocaleDateString('pt-BR')} - ${now.toLocaleDateString('pt-BR')}</p>
                    <div class="report-summary">
                        <div class="report-summary-item">
                            <h4>Total de Registros</h4>
                            <p>${total}</p>
                        </div>
                        <div class="report-summary-item">
                            <h4>Emoção Mais Comum</h4>
                            <p>${emotions[mostCommon].emoji} ${mostCommon}</p>
                        </div>
                    </div>
                    <div class="report-chart-container">
                        <canvas id="reportTrendChart"></canvas>
                    </div>
                    <hr>
                    <div class="report-entries-list">
                        ${entriesHTML}
                    </div>
                </div>
            `;

            reportPreview.innerHTML = reportHTML;

            // Render chart
            const sortedDates = Object.keys(trendData).sort();
            const chartLabels = sortedDates.map(date => new Date(date).toLocaleDateString('pt-BR', { day: 'd', month: 'M' }));
            const positiveData = sortedDates.map(date => trendData[date].positive);
            const negativeData = sortedDates.map(date => trendData[date].negative);
            renderReportChart(chartLabels, positiveData, negativeData);

            printReportBtn.disabled = false;
            emailReportBtn.disabled = false;
        }

        function renderReportChart(labels, positiveData, negativeData) {
            const ctx = document.getElementById('reportTrendChart')?.getContext('2d');
            if (!ctx) return;

            const style = getComputedStyle(document.documentElement);
            const successColor = style.getPropertyValue('--success').trim();
            const accentColor = style.getPropertyValue('--accent').trim();
            const textColor = style.getPropertyValue('--text').trim();

            reportChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [
                        {
                            label: 'Positivas',
                            data: positiveData,
                            borderColor: successColor,
                            backgroundColor: successColor + '1A', // ~10% opacity
                            fill: true,
                            tension: 0.3,
                            pointBackgroundColor: successColor
                        },
                        {
                            label: 'Negativas',
                            data: negativeData,
                            borderColor: accentColor,
                            backgroundColor: accentColor + '1A', // ~10% opacity
                            fill: true,
                            tension: 0.3,
                            pointBackgroundColor: accentColor
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: { beginAtZero: true, ticks: { precision: 0, color: textColor } },
                        x: { ticks: { color: textColor } }
                    },
                    plugins: {
                        legend: { position: 'top', labels: { color: textColor } },
                        title: { display: true, text: 'Tendência de Emoções no Período', color: textColor, font: { size: 16 } }
                    }
                }
            });
        }

        function printReport() {
            const printArea = document.createElement('div');
            printArea.id = 'printArea';
            printArea.innerHTML = document.getElementById('reportPrintWrapper').innerHTML;

            const canvasInPrintArea = printArea.querySelector('#reportTrendChart');
            if (reportChart && canvasInPrintArea) {
                const chartImage = reportChart.toBase64Image();
                const img = document.createElement('img');
                img.src = chartImage;
                img.style.width = '100%';
                img.style.height = 'auto';
                canvasInPrintArea.parentNode.replaceChild(img, canvasInPrintArea);
            }

            document.body.appendChild(printArea);
            
            window.print();

            document.body.removeChild(printArea);
        }

        function emailReport() {
            const period = reportPeriod.options[reportPeriod.selectedIndex].text;
            const reportNode = reportPreview.cloneNode(true);

            const total = reportNode.querySelector('.report-summary-item p').textContent;
            const mostCommon = reportNode.querySelectorAll('.report-summary-item p')[1].textContent;

            let entriesText = '';
            reportNode.querySelectorAll('.history-item').forEach(item => {
                const date = item.querySelector('.history-date').textContent;
                const emoji = item.querySelector('.history-emoji').textContent;
                let note = item.querySelector('.history-note').textContent;
                if (note === 'Sem observações') {
                    note = '';
                } else {
                    note = ` - ${note}`;
                }
                entriesText += `${date}: ${emoji}${note}\n`;
            });

            const subject = `Relatório de Emoções EmoTracker - ${period}`;
            const body = `
Olá,

Aqui está o seu relatório de emoções para o período: ${period}.

--- RESUMO ---
Total de Registros: ${total}
Emoção Mais Comum: ${mostCommon.trim()}

--- REGISTROS DETALHADOS ---
${entriesText}

Gerado por EmoTracker.
            `;

            const mailtoLink = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.trim())}`;
            window.location.href = mailtoLink;
        }

        function getDailyMoodScores() {
            const moodScores = {};
            emotionHistory.forEach(entry => {
                const date = new Date(entry.date);
                const dayKey = new Date(date.getFullYear(), date.getMonth(), date.getDate()).toISOString().split('T')[0];
                
                if (!moodScores[dayKey]) {
                    moodScores[dayKey] = { score: 0, count: 0 };
                }

                const type = emotions[entry.emotion]?.type;
                if (type === 'positive') {
                    moodScores[dayKey].score++;
                } else if (type === 'negative') {
                    moodScores[dayKey].score--;
                }
                moodScores[dayKey].count++;
            });
            return moodScores;
        }

        function getHeatmapColor(score, maxScore) {
            if (score === 0) return 'transparent';

            const style = getComputedStyle(document.documentElement);
            const colorHex = style.getPropertyValue(score > 0 ? '--success' : '--accent').trim().substring(1);
            const opacity = 0.15 + (Math.abs(score) / maxScore) * 0.6;
            
            const r = parseInt(colorHex.substring(0, 2), 16);
            const g = parseInt(colorHex.substring(2, 4), 16);
            const b = parseInt(colorHex.substring(4, 6), 16);

            return `rgba(${r}, ${g}, ${b}, ${opacity})`;
        }

        // --- Custom Emotions Functions ---
        function renderManageEmotionsList() {
            emotionsManagementList.innerHTML = '';
            const emotionsInUse = new Set(emotionHistory.map(entry => entry.emotion));

            for (const key in emotions) {
                const emotion = emotions[key];
                const li = document.createElement('li');
                li.className = 'emotions-manage-item';
                const isDeletable = emotion.isCustom && !emotionsInUse.has(key);

                li.innerHTML = `
                    <span class="emotion-emoji">${emotion.emoji}</span>
                    <span class="emotion-name">${key}</span>
                    <span class="emotion-type ${emotion.type}">${emotion.type}</span>
                    <button class="delete-emotion-btn" data-emotion-key="${key}" ${!isDeletable ? 'disabled title="Não é possível excluir emoções padrão ou em uso"' : ''}>&times;</button>
                `;
                emotionsManagementList.appendChild(li);
            }
        }

        function handleAddCustomEmotion(event) {
            event.preventDefault();
            const nameInput = document.getElementById('newEmotionName');
            const emojiInput = document.getElementById('newEmotionEmoji');
            const typeInput = document.getElementById('newEmotionType');

            const name = nameInput.value.trim().toLowerCase();
            const emoji = emojiInput.value.trim();
            const type = typeInput.value;

            if (!name || !emoji) {
                alert('Por favor, preencha o nome e o emoji.');
                return;
            }
            if (emotions[name]) {
                alert('Uma emoção com este nome já existe.');
                return;
            }

            emotions[name] = { emoji: emoji, type: type, isCustom: true };
            saveEmotions();
            getColorForEmotion(name); // Generate and save color
            
            populateEmotionGrid();
            populateEditModalEmotions();
            renderManageEmotionsList();

            nameInput.value = '';
            emojiInput.value = '';
        }

        function handleDeleteCustomEmotion(event) {
            if (!event.target.classList.contains('delete-emotion-btn')) return;
            const keyToDelete = event.target.dataset.emotionKey;
            if (!keyToDelete || !emotions[keyToDelete] || !emotions[keyToDelete].isCustom) return;
            if (confirm(`Tem certeza que deseja excluir a emoção "${keyToDelete}"?`)) {
                delete emotions[keyToDelete];
                delete colorMap[keyToDelete];
                saveEmotions();
                saveColorMap();
                renderManageEmotionsList();
                refreshAllUI();
            }
        }

        // --- Daily Reminder Functions ---
        function initReminders() {
            if (!('Notification' in window)) {
                document.getElementById('remindersCard').innerHTML = '<p>Seu navegador não suporta notificações.</p>';
                return;
            }

            const settings = JSON.parse(localStorage.getItem(REMINDER_SETTINGS_KEY)) || { isActive: false, time: '19:00' };
            localStorage.setItem(REMINDER_SETTINGS_KEY, JSON.stringify(settings));

            reminderTime.value = settings.time;
            updateReminderUI();

            if (settings.isActive && Notification.permission === 'granted') {
                startReminderCheck();
            }
        }

        function updateReminderUI() {
            const settings = JSON.parse(localStorage.getItem(REMINDER_SETTINGS_KEY));
            const permission = Notification.permission;

            if (permission === 'denied') {
                reminderStatus.textContent = 'As notificações estão bloqueadas. Você precisa permitir nas configurações do seu navegador.';
                toggleReminderBtn.disabled = true;
                reminderTime.disabled = true;
                return;
            }

            if (settings.isActive && permission === 'granted') {
                reminderStatus.textContent = `Lembretes ativados para as ${settings.time}.`;
                toggleReminderBtn.textContent = 'Desativar Lembretes';
                toggleReminderBtn.classList.remove('btn-primary');
                toggleReminderBtn.classList.add('btn-outline');
                reminderTime.disabled = true;
            } else {
                reminderStatus.textContent = 'Os lembretes estão desativados.';
                toggleReminderBtn.textContent = 'Ativar Lembretes';
                toggleReminderBtn.classList.add('btn-primary');
                toggleReminderBtn.classList.remove('btn-outline');
                reminderTime.disabled = false;
            }
        }

        async function handleToggleReminder() {
            const settings = JSON.parse(localStorage.getItem(REMINDER_SETTINGS_KEY));
            let permission = Notification.permission;

            if (settings.isActive) { // Deactivate
                settings.isActive = false;
                localStorage.setItem(REMINDER_SETTINGS_KEY, JSON.stringify(settings));
                clearInterval(reminderInterval);
            } else { // Activate
                if (permission === 'default') {
                    permission = await Notification.requestPermission();
                }

                if (permission === 'granted') {
                    settings.isActive = true;
                    settings.time = reminderTime.value;
                    localStorage.setItem(REMINDER_SETTINGS_KEY, JSON.stringify(settings));
                    startReminderCheck();
                }
            }
            updateReminderUI();
        }

        function startReminderCheck() {
            clearInterval(reminderInterval);
            reminderInterval = setInterval(checkToShowNotification, 60000); // Check every minute
        }

        function checkToShowNotification() {
            const settings = JSON.parse(localStorage.getItem(REMINDER_SETTINGS_KEY));
            if (!settings.isActive || Notification.permission !== 'granted') return;

            const now = new Date();
            const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
            const today = now.toISOString().split('T')[0];

            if (currentTime === settings.time && settings.lastNotified !== today) {
                new Notification('Lembrete EmoTracker', {
                    body: 'Não se esqueça de registrar como você está se sentindo hoje! 🧘',
                    icon: 'https://cdn-icons-png.flaticon.com/512/138/138670.png' // A simple brain icon
                });
                settings.lastNotified = today;
                localStorage.setItem(REMINDER_SETTINGS_KEY, JSON.stringify(settings));
            }
        }

        // --- Review Mode Functions ---
        function showRandomEntry() {
            if (emotionHistory.length === 0) {
                reviewContent.innerHTML = '<p class="history-list-empty">Você ainda não tem registros para revisar. Comece a registrar suas emoções!</p>';
                showAnotherReviewBtn.style.display = 'none';
                return;
            }

            showAnotherReviewBtn.style.display = 'inline-block';

            const randomIndex = Math.floor(Math.random() * emotionHistory.length);
            const entry = emotionHistory[randomIndex];
            const emotionData = emotions[entry.emotion] || { emoji: '❓', type: 'neutral' };

            const formattedDate = new Date(entry.date).toLocaleString('pt-BR', {
                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
            });

            const noteHTML = entry.note 
                ? entry.note.replace(/</g, "&lt;").replace(/>/g, "&gt;")
                : '<i>Nenhuma observação foi adicionada para este momento.</i>';

            const tagsHTML = entry.tags && entry.tags.length > 0 
                ? `<ul class="tag-list" style="justify-content: center; margin-top: 20px;">${entry.tags.map(tag => `<li class="tag-item">${tag}</li>`).join('')}</ul>` 
                : '';

            const imageHTML = entry.imageUrl ? `<img src="${entry.imageUrl}" alt="Anexo" class="review-image">` : '';

            reviewContent.innerHTML = `
                <div class="review-content">
                    <p class="review-date">${formattedDate}</p>
                    <div class="review-main">
                        <span class="review-emoji">${emotionData.emoji}</span>
                        <h3 class="review-emotion-name">${entry.emotion}</h3>
                    </div>
                    <div class="review-note-container">
                        <p>${noteHTML}</p>
                    </div>
                    ${tagsHTML}
                    ${imageHTML}
                </div>
            `;
        }

        // --- Image Handling Helper Functions ---
        function handleImagePreview(event, previewEl, containerEl) {
            const file = event.target.files[0];
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    previewEl.src = e.target.result;
                    containerEl.style.display = 'block';
                };
                reader.readAsDataURL(file);
            }
        }

        function removeImagePreview(previewEl, containerEl, inputEl) {
            previewEl.src = '#';
            containerEl.style.display = 'none';
            if (inputEl) inputEl.value = '';
        }

        function openImageViewer(url) {
            fullImageView.src = url;
            imageViewerModal.style.display = 'flex';
        }

        // --- Guided Journaling Function ---
        function handleGuidedJournal() {
            let prompts;
            if (selectedEmotion && emotions[selectedEmotion]) {
                const type = emotions[selectedEmotion].type;
                prompts = journalPrompts[type] || journalPrompts.general;
            } else {
                prompts = journalPrompts.general;
            }

            const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];

            if (emotionNote.value.trim() === '') {
                emotionNote.value = randomPrompt;
            } else {
                emotionNote.value += `\n\n${randomPrompt}`;
            }
            emotionNote.focus();
        }

        // --- Tag Functions ---
        function renderTagFilters() {
            const allTags = new Set();
            emotionHistory.forEach(entry => {
                if (entry.tags) {
                    entry.tags.forEach(tag => allTags.add(tag));
                }
            });

            if (allTags.size === 0) {
                tagFiltersContainer.style.display = 'none';
                return;
            }

            tagFiltersContainer.style.display = 'flex';
            let buttonsHTML = `<button class="btn btn-small ${!selectedTagFilter ? 'active' : ''}" data-tag="all">Todas as Tags</button>`;
            allTags.forEach(tag => {
                buttonsHTML += `<button class="btn btn-small ${selectedTagFilter === tag ? 'active' : ''}" data-tag="${tag}">${tag}</button>`;
            });
            tagFiltersContainer.innerHTML = buttonsHTML;
        }

        // --- Achievements Functions ---
        function checkAndUnlockAchievements() {
            const initialCount = unlockedAchievements.size;

            // FIRST_ENTRY
            if (emotionHistory.length >= 1) unlockedAchievements.add('FIRST_ENTRY');
            // WEEK_STREAK
            if (calculateStreak() >= 7) unlockedAchievements.add('WEEK_STREAK');
            // TEN_NOTES
            if (emotionHistory.filter(e => e.note && e.note.trim()).length >= 10) unlockedAchievements.add('TEN_NOTES');
            // FIVE_EMOTIONS
            if (new Set(emotionHistory.map(e => e.emotion)).size >= 5) unlockedAchievements.add('FIVE_EMOTIONS');
            // TEN_POSITIVE
            if (emotionHistory.filter(e => emotions[e.emotion]?.type === 'positive').length >= 10) unlockedAchievements.add('TEN_POSITIVE');
            // FIVE_TAGS
            const allTags = new Set();
            emotionHistory.forEach(e => e.tags?.forEach(tag => allTags.add(tag)));
            if (allTags.size >= 5) unlockedAchievements.add('FIVE_TAGS');
            // FIVE_IMAGES
            if (emotionHistory.filter(e => e.imageUrl).length >= 5) unlockedAchievements.add('FIVE_IMAGES');

            if (unlockedAchievements.size > initialCount) {
                saveUnlockedAchievements();
                // Find the newly unlocked achievement to show a toast
                const allAchievementKeys = Object.keys(achievements);
                const newlyUnlocked = allAchievementKeys.find(key => unlockedAchievements.has(key) && !JSON.parse(localStorage.getItem(UNLOCKED_ACHIEVEMENTS_KEY) || '[]').includes(key));
                if (newlyUnlocked) {
                    showAchievementToast(achievements[newlyUnlocked]);
                }
                renderAchievements();
            }
        }

        function renderAchievements() {
            achievementsList.innerHTML = '';
            for (const key in achievements) {
                const achievement = achievements[key];
                const isUnlocked = unlockedAchievements.has(key);

                const li = document.createElement('li');
                li.className = `achievement-item ${isUnlocked ? 'unlocked' : 'locked'}`;
                li.title = isUnlocked ? 'Desbloqueado!' : 'Bloqueado';

                li.innerHTML = `
                    <div class="achievement-icon">${achievement.icon}</div>
                    <div class="achievement-details">
                        <h4>${achievement.title}</h4>
                        <p>${achievement.description}</p>
                    </div>
                `;
                achievementsList.appendChild(li);
            }
        }

        function showAchievementToast(achievement) {
            const toast = document.createElement('div');
            toast.className = 'toast';
            toast.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 1.5rem;">🏆</span>
                    <div>
                        <h4 style="margin: 0; font-weight: 600;">Conquista Desbloqueada!</h4>
                        <p style="margin: 0; font-size: 0.9rem;">${achievement.title}</p>
                    </div>
                </div>
            `;
            toastContainer.appendChild(toast);

            setTimeout(() => {
                toast.classList.add('show');
            }, 100);

            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 400);
            }, 4000);
        }

        // --- Tag Analysis Chart ---
        function renderTagAnalysisSection() {
            const allTags = new Set();
            emotionHistory.forEach(entry => entry.tags?.forEach(tag => allTags.add(tag)));

            if (allTags.size === 0) {
                tagAnalysisContainer.innerHTML = '';
                return;
            }

            let optionsHTML = '<option value="">-- Selecione uma tag --</option>';
            allTags.forEach(tag => {
                optionsHTML += `<option value="${tag}">${tag}</option>`;
            });

            tagAnalysisContainer.innerHTML = `
                <hr style="margin: 25px 0; border-color: var(--border);">
                <h3>Análise por Tag</h3>
                <p>Selecione uma tag para ver a distribuição de emoções associada a ela.</p>
                <div class="form-group" style="margin-top: 15px;">
                    <select id="tagAnalysisSelect" class="form-control">${optionsHTML}</select>
                </div>
                <div id="tagChartContainer" style="display: none; position: relative; height: 300px; margin-top: 20px;">
                    <canvas id="tagAnalysisChart"></canvas>
                </div>
            `;
        }

        function renderTagAnalysisChart(tag) {
            const tagChartContainer = document.getElementById('tagChartContainer');

            if (tagAnalysisChart) {
                tagAnalysisChart.destroy();
            }

            if (!tag) {
                tagChartContainer.style.display = 'none';
                return;
            }

            const entriesWithTag = emotionHistory.filter(entry => entry.tags && entry.tags.includes(tag));
            
            if (entriesWithTag.length === 0) {
                tagChartContainer.style.display = 'none';
                return;
            }

            const emotionCount = {};
            entriesWithTag.forEach(entry => {
                emotionCount[entry.emotion] = (emotionCount[entry.emotion] || 0) + 1;
            });

            const labels = Object.keys(emotionCount);
            const data = Object.values(emotionCount);
            const backgroundColors = labels.map(emotion => getColorForEmotion(emotion));

            tagChartContainer.style.display = 'block';
            const ctx = document.getElementById('tagAnalysisChart').getContext('2d');

            tagAnalysisChart = new Chart(ctx, {
                type: 'pie',
                data: {
                    labels: labels,
                    datasets: [{
                        data: data,
                        backgroundColor: backgroundColors,
                        borderColor: 'var(--card-bg)',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'right', labels: { color: 'var(--text)' } },
                        title: { display: true, text: `Emoções para a Tag #${tag}`, color: 'var(--text)', font: { size: 16 } }
                    }
                }
            });
        }

        // --- Personal Goals Functions ---
        function renderPersonalGoals() {
            personalGoalsList.innerHTML = '';
            if (personalGoals.length === 0) {
                personalGoalsList.innerHTML = '<p class="history-list-empty" style="padding: 10px 0;">Adicione objetivos pessoais para acompanhar seu progresso!</p>';
                return;
            }

            personalGoals.forEach(goal => {
                const { current, target, progress } = calculatePersonalGoalProgress(goal);
                const isCompletedForToday = goal.completions.some(c => isToday(c));

                const li = document.createElement('li');
                li.className = 'goal-item personal-goal-item';
                if (current >= target) {
                    li.classList.add('completed');
                }

                li.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 15px; width: 100%;">
                        <div class="goal-info">
                            <span class="goal-icon">🎯</span>
                            <span>${goal.text}</span>
                        </div>
                        <button class="btn btn-secondary btn-small complete-personal-goal-btn" data-goal-id="${goal.id}" ${isCompletedForToday ? 'disabled' : ''}>
                            ${isCompletedForToday ? 'Feito ✓' : 'Feito Hoje'}
                        </button>
                    </div>
                    <div class="goal-progress">
                        <div class="goal-progress-bar-container">
                            <div class="goal-progress-bar" style="width: ${progress}%;"></div>
                        </div>
                        <span class="goal-progress-text">${current} / ${target}</span>
                    </div>
                `;
                personalGoalsList.appendChild(li);
            });
        }

        function renderPersonalGoalsManagementList() {
            personalGoalsManagementList.innerHTML = '';
            if (personalGoals.length === 0) {
                personalGoalsManagementList.innerHTML = '<p class="history-list-empty" style="padding: 10px 0;">Nenhum objetivo pessoal adicionado.</p>';
                return;
            }

            personalGoals.forEach(goal => {
                const li = document.createElement('li');
                li.className = 'emotions-manage-item';
                li.innerHTML = `
                    <span class="emotion-emoji">🎯</span>
                    <span class="emotion-name">${goal.text} (${goal.target}x por ${goal.frequency === 'week' ? 'semana' : 'dia'})</span>
                    <button class="delete-emotion-btn" data-goal-id="${goal.id}">&times;</button>
                `;
                personalGoalsManagementList.appendChild(li);
            });
        }

        function handleAddPersonalGoal(event) {
            event.preventDefault();
            const textInput = document.getElementById('personalGoalText');
            const targetInput = document.getElementById('personalGoalTarget');
            const frequencyInput = document.getElementById('personalGoalFrequency');

            const newGoal = {
                id: Date.now().toString(),
                text: textInput.value.trim(),
                target: parseInt(targetInput.value, 10),
                frequency: frequencyInput.value,
                completions: []
            };

            if (!newGoal.text || !newGoal.target) {
                alert('Por favor, preencha todos os campos.');
                return;
            }

            personalGoals.push(newGoal);
            savePersonalGoals();
            renderPersonalGoals();
            renderPersonalGoalsManagementList();
            addPersonalGoalForm.reset();
        }

        function handleDeletePersonalGoal(event) {
            if (!event.target.classList.contains('delete-emotion-btn')) return;
            const goalId = event.target.dataset.goalId;
            if (!goalId) return;

            if (confirm('Tem certeza que deseja excluir este objetivo?')) {
                personalGoals = personalGoals.filter(goal => goal.id !== goalId);
                savePersonalGoals();
                renderPersonalGoals();
                renderPersonalGoalsManagementList();
            }
        }

        function handleCompletePersonalGoal(event) {
            if (!event.target.classList.contains('complete-personal-goal-btn')) return;
            const goalId = event.target.dataset.goalId;
            const goal = personalGoals.find(g => g.id === goalId);
            if (!goal) return;

            goal.completions.push(new Date().toISOString());
            savePersonalGoals();
            renderPersonalGoals();
            renderPersonalGoalsChart();
        }

        function calculatePersonalGoalProgress(goal) {
            const now = new Date();
            let currentCompletions = 0;

            if (goal.frequency === 'week') {
                const startOfWeek = getStartOfWeek(now);
                currentCompletions = goal.completions.filter(c => new Date(c).getTime() >= startOfWeek).length;
            } else { // 'day'
                const startOfToday = new Date(now).setHours(0, 0, 0, 0);
                currentCompletions = goal.completions.filter(c => new Date(c).getTime() >= startOfToday).length;
            }

            const progress = (currentCompletions / goal.target) * 100;
            return { current: currentCompletions, target: goal.target, progress: progress };
        }

        function renderPersonalGoalsChart() {
            if (personalGoals.length === 0) {
                personalGoalsChartContainer.style.display = 'none';
                return;
            }
            personalGoalsChartContainer.style.display = 'block';

            if (personalGoalsChart) {
                personalGoalsChart.destroy();
            }

            const labels = personalGoals.map(g => g.text);
            const data = personalGoals.map(g => calculatePersonalGoalProgress(g).progress);
            
            const style = getComputedStyle(document.documentElement);
            const primaryColor = style.getPropertyValue('--primary').trim();
            const successColor = style.getPropertyValue('--success').trim();
            const textColor = style.getPropertyValue('--text').trim();

            const backgroundColors = data.map(progress => progress >= 100 ? successColor : primaryColor);

            const ctx = document.getElementById('personalGoalsChart').getContext('2d');
            personalGoalsChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Progresso (%)',
                        data: data,
                        backgroundColor: backgroundColors,
                        borderRadius: 6,
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    indexAxis: 'y', // Horizontal bar chart
                    scales: {
                        x: {
                            beginAtZero: true,
                            max: 100,
                            ticks: { 
                                color: textColor,
                                callback: function(value) { return value + '%' }
                            }
                        },
                        y: { ticks: { color: textColor } }
                    },
                    plugins: {
                        legend: { display: false },
                        title: { display: false }
                    }
                }
            });
        }

        // --- Helper Functions ---
        function getStartOfWeek(date) {
            const d = new Date(date);
            const day = d.getDay();
            const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday as start of week
            return new Date(d.setDate(diff)).setHours(0, 0, 0, 0);
        }

        function isToday(someDate) {
            const today = new Date();
            const d = new Date(someDate);
            return d.getDate() === today.getDate() &&
                d.getMonth() === today.getMonth() &&
                d.getFullYear() === today.getFullYear();
        }

        // --- Image Handling Helper Functions ---
        function handleImagePreview(event, previewEl, containerEl) {
            const file = event.target.files[0];
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    previewEl.src = e.target.result;
                    containerEl.style.display = 'block';
                };
                reader.readAsDataURL(file);
            }
        }

        function removeImagePreview(previewEl, containerEl, inputEl) {
            previewEl.src = '#';
            containerEl.style.display = 'none';
            if (inputEl) inputEl.value = '';
        }

        function openImageViewer(url) {
            fullImageView.src = url;
            imageViewerModal.style.display = 'flex';
        }

        // --- Guided Journaling Function ---
        function handleGuidedJournal() {
            let prompts;
            if (selectedEmotion && emotions[selectedEmotion]) {
                const type = emotions[selectedEmotion].type;
                prompts = journalPrompts[type] || journalPrompts.general;
            } else {
                prompts = journalPrompts.general;
            }

            const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];

            if (emotionNote.value.trim() === '') {
                emotionNote.value = randomPrompt;
            } else {
                emotionNote.value += `\n\n${randomPrompt}`;
            }
            emotionNote.focus();
        }

        // --- Tag Functions ---
        function renderTagFilters() {
            const allTags = new Set();
            emotionHistory.forEach(entry => {
                if (entry.tags) {
                    entry.tags.forEach(tag => allTags.add(tag));
                }
            });

            if (allTags.size === 0) {
                tagFiltersContainer.style.display = 'none';
                return;
            }

            tagFiltersContainer.style.display = 'flex';
            let buttonsHTML = `<button class="btn btn-small ${!selectedTagFilter ? 'active' : ''}" data-tag="all">Todas as Tags</button>`;
            allTags.forEach(tag => {
                buttonsHTML += `<button class="btn btn-small ${selectedTagFilter === tag ? 'active' : ''}" data-tag="${tag}">${tag}</button>`;
            });
            tagFiltersContainer.innerHTML = buttonsHTML;
        }

        // --- Achievements Functions ---
        function checkAndUnlockAchievements() {
            const initialCount = unlockedAchievements.size;

            // FIRST_ENTRY
            if (emotionHistory.length >= 1) unlockedAchievements.add('FIRST_ENTRY');
            // WEEK_STREAK
            if (calculateStreak() >= 7) unlockedAchievements.add('WEEK_STREAK');
            // TEN_NOTES
            if (emotionHistory.filter(e => e.note && e.note.trim()).length >= 10) unlockedAchievements.add('TEN_NOTES');
            // FIVE_EMOTIONS
            if (new Set(emotionHistory.map(e => e.emotion)).size >= 5) unlockedAchievements.add('FIVE_EMOTIONS');
            // TEN_POSITIVE
            if (emotionHistory.filter(e => emotions[e.emotion]?.type === 'positive').length >= 10) unlockedAchievements.add('TEN_POSITIVE');
            // FIVE_TAGS
            const allTags = new Set();
            emotionHistory.forEach(e => e.tags?.forEach(tag => allTags.add(tag)));
            if (allTags.size >= 5) unlockedAchievements.add('FIVE_TAGS');
            // FIVE_IMAGES
            if (emotionHistory.filter(e => e.imageUrl).length >= 5) unlockedAchievements.add('FIVE_IMAGES');

            if (unlockedAchievements.size > initialCount) {
                saveUnlockedAchievements();
                // Find the newly unlocked achievement to show a toast
                const allAchievementKeys = Object.keys(achievements);
                const newlyUnlocked = allAchievementKeys.find(key => unlockedAchievements.has(key) && !JSON.parse(localStorage.getItem(UNLOCKED_ACHIEVEMENTS_KEY) || '[]').includes(key));
                if (newlyUnlocked) {
                    showAchievementToast(achievements[newlyUnlocked]);
                }
                renderAchievements();
            }
        }

        function renderAchievements() {
            achievementsList.innerHTML = '';
            for (const key in achievements) {
                const achievement = achievements[key];
                const isUnlocked = unlockedAchievements.has(key);

                const li = document.createElement('li');
                li.className = `achievement-item ${isUnlocked ? 'unlocked' : 'locked'}`;
                li.title = isUnlocked ? 'Desbloqueado!' : 'Bloqueado';

                li.innerHTML = `
                    <div class="achievement-icon">${achievement.icon}</div>
                    <div class="achievement-details">
                        <h4>${achievement.title}</h4>
                        <p>${achievement.description}</p>
                    </div>
                `;
                achievementsList.appendChild(li);
            }
        }

        function showAchievementToast(achievement) {
            const toast = document.createElement('div');
            toast.className = 'toast';
            toast.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 1.5rem;">🏆</span>
                    <div>
                        <h4 style="margin: 0; font-weight: 600;">Conquista Desbloqueada!</h4>
                        <p style="margin: 0; font-size: 0.9rem;">${achievement.title}</p>
                    </div>
                </div>
            `;
            toastContainer.appendChild(toast);

            setTimeout(() => {
                toast.classList.add('show');
            }, 100);

            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 400);
            }, 4000);
        }

        // --- Tag Analysis Chart ---
        function renderTagAnalysisSection() {
            const allTags = new Set();
            emotionHistory.forEach(entry => entry.tags?.forEach(tag => allTags.add(tag)));

            if (allTags.size === 0) {
                tagAnalysisContainer.innerHTML = '';
                return;
            }

            let optionsHTML = '<option value="">-- Selecione uma tag --</option>';
            allTags.forEach(tag => {
                optionsHTML += `<option value="${tag}">${tag}</option>`;
            });

            tagAnalysisContainer.innerHTML = `
                <hr style="margin: 25px 0; border-color: var(--border);">
                <h3>Análise por Tag</h3>
                <p>Selecione uma tag para ver a distribuição de emoções associada a ela.</p>
                <div class="form-group" style="margin-top: 15px;">
                    <select id="tagAnalysisSelect" class="form-control">${optionsHTML}</select>
                </div>
                <div id="tagChartContainer" style="display: none; position: relative; height: 300px; margin-top: 20px;">
                    <canvas id="tagAnalysisChart"></canvas>
                </div>
            `;
        }

        function renderTagAnalysisChart(tag) {
            const tagChartContainer = document.getElementById('tagChartContainer');

            if (tagAnalysisChart) {
                tagAnalysisChart.destroy();
            }

            if (!tag) {
                tagChartContainer.style.display = 'none';
                return;
            }

            const entriesWithTag = emotionHistory.filter(entry => entry.tags && entry.tags.includes(tag));
            
            if (entriesWithTag.length === 0) {
                tagChartContainer.style.display = 'none';
                return;
            }

            const emotionCount = {};
            entriesWithTag.forEach(entry => {
                emotionCount[entry.emotion] = (emotionCount[entry.emotion] || 0) + 1;
            });

            const labels = Object.keys(emotionCount);
            const data = Object.values(emotionCount);
            const backgroundColors = labels.map(emotion => getColorForEmotion(emotion));

            tagChartContainer.style.display = 'block';
            const ctx = document.getElementById('tagAnalysisChart').getContext('2d');

            tagAnalysisChart = new Chart(ctx, {
                type: 'pie',
                data: {
                    labels: labels,
                    datasets: [{
                        data: data,
                        backgroundColor: backgroundColors,
                        borderColor: 'var(--card-bg)',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'right', labels: { color: 'var(--text)' } },
                        title: { display: true, text: `Emoções para a Tag #${tag}`, color: 'var(--text)', font: { size: 16 } }
                    }
                }
            });
        }

        // --- Personal Goals Functions ---
        function renderPersonalGoals() {
            personalGoalsList.innerHTML = '';
            if (personalGoals.length === 0) {
                personalGoalsList.innerHTML = '<p class="history-list-empty" style="padding: 10px 0;">Adicione objetivos pessoais para acompanhar seu progresso!</p>';
                return;
            }

            personalGoals.forEach(goal => {
                const { current, target, progress } = calculatePersonalGoalProgress(goal);
                const isCompletedForToday = goal.completions.some(c => isToday(c));

                const li = document.createElement('li');
                li.className = 'goal-item personal-goal-item';
                if (current >= target) {
                    li.classList.add('completed');
                }

                li.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 15px; width: 100%;">
                        <div class="goal-info">
                            <span class="goal-icon">🎯</span>
                            <span>${goal.text}</span>
                        </div>
                        <button class="btn btn-secondary btn-small complete-personal-goal-btn" data-goal-id="${goal.id}" ${isCompletedForToday ? 'disabled' : ''}>
                            ${isCompletedForToday ? 'Feito ✓' : 'Feito Hoje'}
                        </button>
                    </div>
                    <div class="goal-progress">
                        <div class="goal-progress-bar-container">
                            <div class="goal-progress-bar" style="width: ${progress}%;"></div>
                        </div>
                        <span class="goal-progress-text">${current} / ${target}</span>
                    </div>
                `;
                personalGoalsList.appendChild(li);
            });
        }

        function renderPersonalGoalsManagementList() {
            personalGoalsManagementList.innerHTML = '';
            if (personalGoals.length === 0) {
                personalGoalsManagementList.innerHTML = '<p class="history-list-empty" style="padding: 10px 0;">Nenhum objetivo pessoal adicionado.</p>';
                return;
            }

            personalGoals.forEach(goal => {
                const li = document.createElement('li');
                li.className = 'emotions-manage-item';
                li.innerHTML = `
                    <span class="emotion-emoji">🎯</span>
                    <span class="emotion-name">${goal.text} (${goal.target}x por ${goal.frequency === 'week' ? 'semana' : 'dia'})</span>
                    <button class="delete-emotion-btn" data-goal-id="${goal.id}">&times;</button>
                `;
                personalGoalsManagementList.appendChild(li);
            });
        }

        function handleAddPersonalGoal(event) {
            event.preventDefault();
            const textInput = document.getElementById('personalGoalText');
            const targetInput = document.getElementById('personalGoalTarget');
            const frequencyInput = document.getElementById('personalGoalFrequency');

            const newGoal = {
                id: Date.now().toString(),
                text: textInput.value.trim(),
                target: parseInt(targetInput.value, 10),
                frequency: frequencyInput.value,
                completions: []
            };

            if (!newGoal.text || !newGoal.target) {
                alert('Por favor, preencha todos os campos.');
                return;
            }

            personalGoals.push(newGoal);
            savePersonalGoals();
            renderPersonalGoals();
            renderPersonalGoalsManagementList();
            addPersonalGoalForm.reset();
        }

        function handleDeletePersonalGoal(event) {
            if (!event.target.classList.contains('delete-emotion-btn')) return;
            const goalId = event.target.dataset.goalId;
            if (!goalId) return;

            if (confirm('Tem certeza que deseja excluir este objetivo?')) {
                personalGoals = personalGoals.filter(goal => goal.id !== goalId);
                savePersonalGoals();
                renderPersonalGoals();
                renderPersonalGoalsManagementList();
            }
        }

        function handleCompletePersonalGoal(event) {
            if (!event.target.classList.contains('complete-personal-goal-btn')) return;
            const goalId = event.target.dataset.goalId;
            const goal = personalGoals.find(g => g.id === goalId);
            if (!goal) return;

            goal.completions.push(new Date().toISOString());
            savePersonalGoals();
            renderPersonalGoals();
            renderPersonalGoalsChart();
        }

        function calculatePersonalGoalProgress(goal) {
            const now = new Date();
            let currentCompletions = 0;

            if (goal.frequency === 'week') {
                const startOfWeek = getStartOfWeek(now);
                currentCompletions = goal.completions.filter(c => new Date(c).getTime() >= startOfWeek).length;
            } else { // 'day'
                const startOfToday = new Date(now).setHours(0, 0, 0, 0);
                currentCompletions = goal.completions.filter(c => new Date(c).getTime() >= startOfToday).length;
            }

            const progress = (currentCompletions / goal.target) * 100;
            return { current: currentCompletions, target: goal.target, progress: progress };
        }

        function renderPersonalGoalsChart() {
            if (personalGoals.length === 0) {
                personalGoalsChartContainer.style.display = 'none';
                return;
            }
            personalGoalsChartContainer.style.display = 'block';

            if (personalGoalsChart) {
                personalGoalsChart.destroy();
            }

            const labels = personalGoals.map(g => g.text);
            const data = personalGoals.map(g => calculatePersonalGoalProgress(g).progress);
            
            const style = getComputedStyle(document.documentElement);
            const primaryColor = style.getPropertyValue('--primary').trim();
            const successColor = style.getPropertyValue('--success').trim();
            const textColor = style.getPropertyValue('--text').trim();

            const backgroundColors = data.map(progress => progress >= 100 ? successColor : primaryColor);

            const ctx = document.getElementById('personalGoalsChart').getContext('2d');
            personalGoalsChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Progresso (%)',
                        data: data,
                        backgroundColor: backgroundColors,
                        borderRadius: 6,
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    indexAxis: 'y', // Horizontal bar chart
                    scales: {
                        x: {
                            beginAtZero: true,
                            max: 100,
                            ticks: { 
                                color: textColor,
                                callback: function(value) { return value + '%' }
                            }
                        },
                        y: { ticks: { color: textColor } }
                    },
                    plugins: {
                        legend: { display: false },
                        title: { display: false }
                    }
                }
            });
        }

        // --- Helper Functions ---
        function getStartOfWeek(date) {
            const d = new Date(date);
            const day = d.getDay();
            const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday as start of week
            return new Date(d.setDate(diff)).setHours(0, 0, 0, 0);
        }

        function isToday(someDate) {
            const today = new Date();
            const d = new Date(someDate);
            return d.getDate() === today.getDate() &&
                d.getMonth() === today.getMonth() &&
                d.getFullYear() === today.getFullYear();
        }

        // --- Image Handling Helper Functions ---
        function handleImagePreview(event, previewEl, containerEl) {
            const file = event.target.files[0];
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    previewEl.src = e.target.result;
                    containerEl.style.display = 'block';
                };
                reader.readAsDataURL(file);
            }
        }

        function removeImagePreview(previewEl, containerEl, inputEl) {
            previewEl.src = '#';
            containerEl.style.display = 'none';
            if (inputEl) inputEl.value = '';
        }

        function openImageViewer(url) {
            fullImageView.src = url;
            imageViewerModal.style.display = 'flex';
        }

        // --- Guided Journaling Function ---
        function handleGuidedJournal() {
            let prompts;
            if (selectedEmotion && emotions[selectedEmotion]) {
                const type = emotions[selectedEmotion].type;
                prompts = journalPrompts[type] || journalPrompts.general;
            } else {
                prompts = journalPrompts.general;
            }

            const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];

            if (emotionNote.value.trim() === '') {
                emotionNote.value = randomPrompt;
            } else {
                emotionNote.value += `\n\n${randomPrompt}`;
            }
            emotionNote.focus();
        }

        // --- Tag Functions ---
        function renderTagFilters() {
            const allTags = new Set();
            emotionHistory.forEach(entry => {
                if (entry.tags) {
                    entry.tags.forEach(tag => allTags.add(tag));
                }
            });

            if (allTags.size === 0) {
                tagFiltersContainer.style.display = 'none';
                return;
            }

            tagFiltersContainer.style.display = 'flex';
            let buttonsHTML = `<button class="btn btn-small ${!selectedTagFilter ? 'active' : ''}" data-tag="all">Todas as Tags</button>`;
            allTags.forEach(tag => {
                buttonsHTML += `<button class="btn btn-small ${selectedTagFilter === tag ? 'active' : ''}" data-tag="${tag}">${tag}</button>`;
            });
            tagFiltersContainer.innerHTML = buttonsHTML;
        }

        // --- Achievements Functions ---
        function checkAndUnlockAchievements() {
            const initialCount = unlockedAchievements.size;

            // FIRST_ENTRY
            if (emotionHistory.length >= 1) unlockedAchievements.add('FIRST_ENTRY');
            // WEEK_STREAK
            if (calculateStreak() >= 7) unlockedAchievements.add('WEEK_STREAK');
            // TEN_NOTES
            if (emotionHistory.filter(e => e.note && e.note.trim()).length >= 10) unlockedAchievements.add('TEN_NOTES');
            // FIVE_EMOTIONS
            if (new Set(emotionHistory.map(e => e.emotion)).size >= 5) unlockedAchievements.add('FIVE_EMOTIONS');
            // TEN_POSITIVE
            if (emotionHistory.filter(e => emotions[e.emotion]?.type === 'positive').length >= 10) unlockedAchievements.add('TEN_POSITIVE');
            // FIVE_TAGS
            const allTags = new Set();
            emotionHistory.forEach(e => e.tags?.forEach(tag => allTags.add(tag)));
            if (allTags.size >= 5) unlockedAchievements.add('FIVE_TAGS');
            // FIVE_IMAGES
            if (emotionHistory.filter(e => e.imageUrl).length >= 5) unlockedAchievements.add('FIVE_IMAGES');

            if (unlockedAchievements.size > initialCount) {
                saveUnlockedAchievements();
                // Find the newly unlocked achievement to show a toast
                const allAchievementKeys = Object.keys(achievements);
                const newlyUnlocked = allAchievementKeys.find(key => unlockedAchievements.has(key) && !JSON.parse(localStorage.getItem(UNLOCKED_ACHIEVEMENTS_KEY) || '[]').includes(key));
                if (newlyUnlocked) {
                    showAchievementToast(achievements[newlyUnlocked]);
                }
                renderAchievements();
            }
        }

        function renderAchievements() {
            achievementsList.innerHTML = '';
            for (const key in achievements) {
                const achievement = achievements[key];
                const isUnlocked = unlockedAchievements.has(key);

                const li = document.createElement('li');
                li.className = `achievement-item ${isUnlocked ? 'unlocked' : 'locked'}`;
                li.title = isUnlocked ? 'Desbloqueado!' : 'Bloqueado';

                li.innerHTML = `
                    <div class="achievement-icon">${achievement.icon}</div>
                    <div class="achievement-details">
                        <h4>${achievement.title}</h4>
                        <p>${achievement.description}</p>
                    </div>
                `;
                achievementsList.appendChild(li);
            }
        }

        function showAchievementToast(achievement) {
            const toast = document.createElement('div');
            toast.className = 'toast';
            toast.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 1.5rem;">🏆</span>
                    <div>
                        <h4 style="margin: 0; font-weight: 600;">Conquista Desbloqueada!</h4>
                        <p style="margin: 0; font-size: 0.9rem;">${achievement.title}</p>
                    </div>
                </div>
            `;
            toastContainer.appendChild(toast);

            setTimeout(() => {
                toast.classList.add('show');
            }, 100);

            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 400);
            }, 4000);
        }

        // --- Tag Analysis Chart ---
        function renderTagAnalysisSection() {
            const allTags = new Set();
            emotionHistory.forEach(entry => entry.tags?.forEach(tag => allTags.add(tag)));

            if (allTags.size === 0) {
                tagAnalysisContainer.innerHTML = '';
                return;
            }

            let optionsHTML = '<option value="">-- Selecione uma tag --</option>';
            allTags.forEach(tag => {
                optionsHTML += `<option value="${tag}">${tag}</option>`;
            });

            tagAnalysisContainer.innerHTML = `
                <hr style="margin: 25px 0; border-color: var(--border);">
                <h3>Análise por Tag</h3>
                <p>Selecione uma tag para ver a distribuição de emoções associada a ela.</p>
                <div class="form-group" style="margin-top: 15px;">
                    <select id="tagAnalysisSelect" class="form-control">${optionsHTML}</select>
                </div>
                <div id="tagChartContainer" style="display: none; position: relative; height: 300px; margin-top: 20px;">
                    <canvas id="tagAnalysisChart"></canvas>
                </div>
            `;
        }

        function renderTagAnalysisChart(tag) {
            const tagChartContainer = document.getElementById('tagChartContainer');

            if (tagAnalysisChart) {
                tagAnalysisChart.destroy();
            }

            if (!tag) {
                tagChartContainer.style.display = 'none';
                return;
            }

            const entriesWithTag = emotionHistory.filter(entry => entry.tags && entry.tags.includes(tag));
            
            if (entriesWithTag.length === 0) {
                tagChartContainer.style.display = 'none';
                return;
            }

            const emotionCount = {};
            entriesWithTag.forEach(entry => {
                emotionCount[entry.emotion] = (emotionCount[entry.emotion] || 0) + 1;
            });

            const labels = Object.keys(emotionCount);
            const data = Object.values(emotionCount);
            const backgroundColors = labels.map(emotion => getColorForEmotion(emotion));

            tagChartContainer.style.display = 'block';
            const ctx = document.getElementById('tagAnalysisChart').getContext('2d');

            tagAnalysisChart = new Chart(ctx, {
                type: 'pie',
                data: {
                    labels: labels,
                    datasets: [{
                        data: data,
                        backgroundColor: backgroundColors,
                        borderColor: 'var(--card-bg)',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'right', labels: { color: 'var(--text)' } },
                        title: { display: true, text: `Emoções para a Tag #${tag}`, color: 'var(--text)', font: { size: 16 } }
                    }
                }
            });
        }

        // --- Personal Goals Functions ---
        function renderPersonalGoals() {
            personalGoalsList.innerHTML = '';
            if (personalGoals.length === 0) {
                personalGoalsList.innerHTML = '<p class="history-list-empty" style="padding: 10px 0;">Adicione objetivos pessoais para acompanhar seu progresso!</p>';
                return;
            }

            personalGoals.forEach(goal => {
                const { current, target, progress } = calculatePersonalGoalProgress(goal);
                const isCompletedForToday = goal.completions.some(c => isToday(c));

                const li = document.createElement('li');
                li.className = 'goal-item personal-goal-item';
                if (current >= target) {
                    li.classList.add('completed');
                }

                li.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 15px; width: 100%;">
                        <div class="goal-info">
                            <span class="goal-icon">🎯</span>
                            <span>${goal.text}</span>
                        </div>
                        <button class="btn btn-secondary btn-small complete-personal-goal-btn" data-goal-id="${goal.id}" ${isCompletedForToday ? 'disabled' : ''}>
                            ${isCompletedForToday ? 'Feito ✓' : 'Feito Hoje'}
                        </button>
                    </div>
                    <div class="goal-progress">
                        <div class="goal-progress-bar-container">
                            <div class="goal-progress-bar" style="width: ${progress}%;"></div>
                        </div>
                        <span class="goal-progress-text">${current} / ${target}</span>
                    </div>
                `;
                personalGoalsList.appendChild(li);
            });
        }

        function renderPersonalGoalsManagementList() {
            personalGoalsManagementList.innerHTML = '';
            if (personalGoals.length === 0) {
                personalGoalsManagementList.innerHTML = '<p class="history-list-empty" style="padding: 10px 0;">Nenhum objetivo pessoal adicionado.</p>';
                return;
            }

            personalGoals.forEach(goal => {
                const li = document.createElement('li');
                li.className = 'emotions-manage-item';
                li.innerHTML = `
                    <span class="emotion-emoji">🎯</span>
                    <span class="emotion-name">${goal.text} (${goal.target}x por ${goal.frequency === 'week' ? 'semana' : 'dia'})</span>
                    <button class="delete-emotion-btn" data-goal-id="${goal.id}">&times;</button>
                `;
                personalGoalsManagementList.appendChild(li);
            });
        }

        function handleAddPersonalGoal(event) {
            event.preventDefault();
            const textInput = document.getElementById('personalGoalText');
            const targetInput = document.getElementById('personalGoalTarget');
            const frequencyInput = document.getElementById('personalGoalFrequency');

            const newGoal = {
                id: Date.now().toString(),
                text: textInput.value.trim(),
                target: parseInt(targetInput.value, 10),
                frequency: frequencyInput.value,
                completions: []
            };

            if (!newGoal.text || !newGoal.target) {
                alert('Por favor, preencha todos os campos.');
                return;
            }

            personalGoals.push(newGoal);
            savePersonalGoals();
            renderPersonalGoals();
            renderPersonalGoalsManagementList();
            addPersonalGoalForm.reset();
        }

        function handleDeletePersonalGoal(event) {
            if (!event.target.classList.contains('delete-emotion-btn')) return;
            const goalId = event.target.dataset.goalId;
            if (!goalId) return;

            if (confirm('Tem certeza que deseja excluir este objetivo?')) {
                personalGoals = personalGoals.filter(goal => goal.id !== goalId);
                savePersonalGoals();
                renderPersonalGoals();
                renderPersonalGoalsManagementList();
            }
        }

        function handleCompletePersonalGoal(event) {
            if (!event.target.classList.contains('complete-personal-goal-btn')) return;
            const goalId = event.target.dataset.goalId;
            const goal = personalGoals.find(g => g.id === goalId);
            if (!goal) return;

            goal.completions.push(new Date().toISOString());
            savePersonalGoals();
            renderPersonalGoals();
            renderPersonalGoalsChart();
        }

        function calculatePersonalGoalProgress(goal) {
            const now = new Date();
            let currentCompletions = 0;

            if (goal.frequency === 'week') {
                const startOfWeek = getStartOfWeek(now);
                currentCompletions = goal.completions.filter(c => new Date(c).getTime() >= startOfWeek).length;
            } else { // 'day'
                const startOfToday = new Date(now).setHours(0, 0, 0, 0);
                currentCompletions = goal.completions.filter(c => new Date(c).getTime() >= startOfToday).length;
            }

            const progress = (currentCompletions / goal.target) * 100;
            return { current: currentCompletions, target: goal.target, progress: progress };
        }

        function renderPersonalGoalsChart() {
            if (personalGoals.length === 0) {
                personalGoalsChartContainer.style.display = 'none';
                return;
            }
            personalGoalsChartContainer.style.display = 'block';

            if (personalGoalsChart) {
                personalGoalsChart.destroy();
            }

            const labels = personalGoals.map(g => g.text);
            const data = personalGoals.map(g => calculatePersonalGoalProgress(g).progress);
            
            const style = getComputedStyle(document.documentElement);
            const primaryColor = style.getPropertyValue('--primary').trim();
            const successColor = style.getPropertyValue('--success').trim();
            const textColor = style.getPropertyValue('--text').trim();

            const backgroundColors = data.map(progress => progress >= 100 ? successColor : primaryColor);

            const ctx = document.getElementById('personalGoalsChart').getContext('2d');
            personalGoalsChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Progresso (%)',
                        data: data,
                        backgroundColor: backgroundColors,
                        borderRadius: 6,
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    indexAxis: 'y', // Horizontal bar chart
                    scales: {
                        x: {
                            beginAtZero: true,
                            max: 100,
                            ticks: { 
                                color: textColor,
                                callback: function(value) { return value + '%' }
                            }
                        },
                        y: { ticks: { color: textColor } }
                    },
                    plugins: {
                        legend: { display: false },
                        title: { display: false }
                    }
                }
            });
        }

        // --- Helper Functions ---
        function getStartOfWeek(date) {
            const d = new Date(date);
            const day = d.getDay();
            const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday as start of week
            return new Date(d.setDate(diff)).setHours(0, 0, 0, 0);
        }

        function isToday(someDate) {
            const today = new Date();
            const d = new Date(someDate);
            return d.getDate() === today.getDate() &&
                d.getMonth() === today.getMonth() &&
                d.getFullYear() === today.getFullYear();
        }

        // --- Image Handling Helper Functions ---
        function handleImagePreview(event, previewEl, containerEl) {
            const file = event.target.files[0];
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    previewEl.src = e.target.result;
                    containerEl.style.display = 'block';
                };
                reader.readAsDataURL(file);
            }
        }

        function removeImagePreview(previewEl, containerEl, inputEl) {
            previewEl.src = '#';
            containerEl.style.display = 'none';
            if (inputEl) inputEl.value = '';
        }

        function openImageViewer(url) {
            fullImageView.src = url;
            imageViewerModal.style.display = 'flex';
        }

        // --- Guided Journaling Function ---
        function handleGuidedJournal() {
            let prompts;
            if (selectedEmotion && emotions[selectedEmotion]) {
                const type = emotions[selectedEmotion].type;
                prompts = journalPrompts[type] || journalPrompts.general;
            } else {
                prompts = journalPrompts.general;
            }

            const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];

            if (emotionNote.value.trim() === '') {
                emotionNote.value = randomPrompt;
            } else {
                emotionNote.value += `\n\n${randomPrompt}`;
            }
            emotionNote.focus();
        }

        // --- Tag Functions ---
        function renderTagFilters() {
            const allTags = new Set();
            emotionHistory.forEach(entry => {
                if (entry.tags) {
                    entry.tags.forEach(tag => allTags.add(tag));
                }
            });

            if (allTags.size === 0) {
                tagFiltersContainer.style.display = 'none';
                return;
            }

            tagFiltersContainer.style.display = 'flex';
            let buttonsHTML = `<button class="btn btn-small ${!selectedTagFilter ? 'active' : ''}" data-tag="all">Todas as Tags</button>`;
            allTags.forEach(tag => {
                buttonsHTML += `<button class="btn btn-small ${selectedTagFilter === tag ? 'active' : ''}" data-tag="${tag}">${tag}</button>`;
            });
            tagFiltersContainer.innerHTML = buttonsHTML;
        }

        // --- Achievements Functions ---
        function checkAndUnlockAchievements() {
            const initialCount = unlockedAchievements.size;

            // FIRST_ENTRY
            if (emotionHistory.length >= 1) unlockedAchievements.add('FIRST_ENTRY');
            // WEEK_STREAK
            if (calculateStreak() >= 7) unlockedAchievements.add('WEEK_STREAK');
            // TEN_NOTES
            if (emotionHistory.filter(e => e.note && e.note.trim()).length >= 10) unlockedAchievements.add('TEN_NOTES');
            // FIVE_EMOTIONS
            if (new Set(emotionHistory.map(e => e.emotion)).size >= 5) unlockedAchievements.add('FIVE_EMOTIONS');
            // TEN_POSITIVE
            if (emotionHistory.filter(e => emotions[e.emotion]?.type === 'positive').length >= 10) unlockedAchievements.add('TEN_POSITIVE');
            // FIVE_TAGS
            const allTags = new Set();
            emotionHistory.forEach(e => e.tags?.forEach(tag => allTags.add(tag)));
            if (allTags.size >= 5) unlockedAchievements.add('FIVE_TAGS');
            // FIVE_IMAGES
            if (emotionHistory.filter(e => e.imageUrl).length >= 5) unlockedAchievements.add('FIVE_IMAGES');

            if (unlockedAchievements.size > initialCount) {
                saveUnlockedAchievements();
                // Find the newly unlocked achievement to show a toast
                const allAchievementKeys = Object.keys(achievements);
                const newlyUnlocked = allAchievementKeys.find(key => unlockedAchievements.has(key) && !JSON.parse(localStorage.getItem(UNLOCKED_ACHIEVEMENTS_KEY) || '[]').includes(key));
                if (newlyUnlocked) {
                    showAchievementToast(achievements[newlyUnlocked]);
                }
                renderAchievements();
            }
        }

        function renderAchievements() {
            achievementsList.innerHTML = '';
            for (const key in achievements) {
                const achievement = achievements[key];
                const isUnlocked = unlockedAchievements.has(key);

                const li = document.createElement('li');
                li.className = `achievement-item ${isUnlocked ? 'unlocked' : 'locked'}`;
                li.title = isUnlocked ? 'Desbloqueado!' : 'Bloqueado';

                li.innerHTML = `
                    <div class="achievement-icon">${achievement.icon}</div>
                    <div class="achievement-details">
                        <h4>${achievement.title}</h4>
                        <p>${achievement.description}</p>
                    </div>
                `;
                achievementsList.appendChild(li);
            }
        }

        function showAchievementToast(achievement) {
            const toast = document.createElement('div');
            toast.className = 'toast';
            toast.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 1.5rem;">🏆</span>
                    <div>
                        <h4 style="margin: 0; font-weight: 600;">Conquista Desbloqueada!</h4>
                        <p style="margin: 0; font-size: 0.9rem;">${achievement.title}</p>
                    </div>
                </div>
            `;
            toastContainer.appendChild(toast);

            setTimeout(() => {
                toast.classList.add('show');
            }, 100);

            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 400);
            }, 4000);
        }

        // --- Tag Analysis Chart ---
        function renderTagAnalysisSection() {
            const allTags = new Set();
            emotionHistory.forEach(entry => entry.tags?.forEach(tag => allTags.add(tag)));

            if (allTags.size === 0) {
                tagAnalysisContainer.innerHTML = '';
                return;
            }

            let optionsHTML = '<option value="">-- Selecione uma tag --</option>';
            allTags.forEach(tag => {
                optionsHTML += `<option value="${tag}">${tag}</option>`;
            });

            tagAnalysisContainer.innerHTML = `
                <hr style="margin: 25px 0; border-color: var(--border);">
                <h3>Análise por Tag</h3>
                <p>Selecione uma tag para ver a distribuição de emoções associada a ela.</p>
                <div class="form-group" style="margin-top: 15px;">
                    <select id="tagAnalysisSelect" class="form-control">${optionsHTML}</select>
                </div>
                <div id="tagChartContainer" style="display: none; position: relative; height: 300px; margin-top: 20px;">
                    <canvas id="tagAnalysisChart"></canvas>
                </div>
            `;
        }

        function renderTagAnalysisChart(tag) {
            const tagChartContainer = document.getElementById('tagChartContainer');

            if (tagAnalysisChart) {
                tagAnalysisChart.destroy();
            }

            if (!tag) {
                tagChartContainer.style.display = 'none';
                return;
            }

            const entriesWithTag = emotionHistory.filter(entry => entry.tags && entry.tags.includes(tag));
            
            if (entriesWithTag.length === 0) {
                tagChartContainer.style.display = 'none';
                return;
            }

            const emotionCount = {};
            entriesWithTag.forEach(entry => {
                emotionCount[entry.emotion] = (emotionCount[entry.emotion] || 0) + 1;
            });

            const labels = Object.keys(emotionCount);
            const data = Object.values(emotionCount);
            const backgroundColors = labels.map(emotion => getColorForEmotion(emotion));

            tagChartContainer.style.display = 'block';
            const ctx = document.getElementById('tagAnalysisChart').getContext('2d');

            tagAnalysisChart = new Chart(ctx, {
                type: 'pie',
                data: {
                    labels: labels,
                    datasets: [{
                        data: data,
                        backgroundColor: backgroundColors,
                        borderColor: 'var(--card-bg)',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'right', labels: { color: 'var(--text)' } },
                        title: { display: true, text: `Emoções para a Tag #${tag}`, color: 'var(--text)', font: { size: 16 } }
                    }
                }
            });
        }

        // --- Personal Goals Functions ---
        function renderPersonalGoals() {
            personalGoalsList.innerHTML = '';
            if (personalGoals.length === 0) {
                personalGoalsList.innerHTML = '<p class="history-list-empty" style="padding: 10px 0;">Adicione objetivos pessoais para acompanhar seu progresso!</p>';
                return;
            }

            personalGoals.forEach(goal => {
                const { current, target, progress } = calculatePersonalGoalProgress(goal);
                const isCompletedForToday = goal.completions.some(c => isToday(c));

                const li = document.createElement('li');
                li.className = 'goal-item personal-goal-item';
                if (current >= target) {
                    li.classList.add('completed');
                }

                li.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 15px; width: 100%;">
                        <div class="goal-info">
                            <span class="goal-icon">🎯</span>
                            <span>${goal.text}</span>
                        </div>
                        <button class="btn btn-secondary btn-small complete-personal-goal-btn" data-goal-id="${goal.id}" ${isCompletedForToday ? 'disabled' : ''}>
                            ${isCompletedForToday ? 'Feito ✓' : 'Feito Hoje'}
                        </button>
                    </div>
                    <div class="goal-progress">
                        <div class="goal-progress-bar-container">
                            <div class="goal-progress-bar" style="width: ${progress}%;"></div>
                        </div>
                        <span class="goal-progress-text">${current} / ${target}</span>
                    </div>
                `;
                personalGoalsList.appendChild(li);
            });
        }

        function renderPersonalGoalsManagementList() {
            personalGoalsManagementList.innerHTML = '';
            if (personalGoals.length === 0) {
                personalGoalsManagementList.innerHTML = '<p class="history-list-empty" style="padding: 10px 0;">Nenhum objetivo pessoal adicionado.</p>';
                return;
            }

            personalGoals.forEach(goal => {
                const li = document.createElement('li');
                li.className = 'emotions-manage-item';
                li.innerHTML = `
                    <span class="emotion-emoji">🎯</span>
                    <span class="emotion-name">${goal.text} (${goal.target}x por ${goal.frequency === 'week' ? 'semana' : 'dia'})</span>
                    <button class="delete-emotion-btn" data-goal-id="${goal.id}">&times;</button>
                `;
                personalGoalsManagementList.appendChild(li);
            });
        }

        function handleAddPersonalGoal(event) {
            event.preventDefault();
            const textInput = document.getElementById('personalGoalText');
            const targetInput = document.getElementById('personalGoalTarget');
            const frequencyInput = document.getElementById('personalGoalFrequency');

            const newGoal = {
                id: Date.now().toString(),
                text: textInput.value.trim(),
                target: parseInt(targetInput.value, 10),
                frequency: frequencyInput.value,
                completions: []
            };

            if (!newGoal.text || !newGoal.target) {
                alert('Por favor, preencha todos os campos.');
                return;
            }

            personalGoals.push(newGoal);
            savePersonalGoals();
            renderPersonalGoals();
            renderPersonalGoalsManagementList();
            addPersonalGoalForm.reset();
        }

        function handleDeletePersonalGoal(event) {
            if (!event.target.classList.contains('delete-emotion-btn')) return;
            const goalId = event.target.dataset.goalId;
            if (!goalId) return;

            if (confirm('Tem certeza que deseja excluir este objetivo?')) {
                personalGoals = personalGoals.filter(goal => goal.id !== goalId);
                savePersonalGoals();
                renderPersonalGoals();
                renderPersonalGoalsManagementList();
            }
        }

        function handleCompletePersonalGoal(event) {
            if (!event.target.classList.contains('complete-personal-goal-btn')) return;
            const goalId = event.target.dataset.goalId;
            const goal = personalGoals.find(g => g.id === goalId);
            if (!goal) return;

            goal.completions.push(new Date().toISOString());
            savePersonalGoals();
            renderPersonalGoals();
            renderPersonalGoalsChart();
        }

        function calculatePersonalGoalProgress(goal) {
            const now = new Date();
            let currentCompletions = 0;

            if (goal.frequency === 'week') {
                const startOfWeek = getStartOfWeek(now);
                currentCompletions = goal.completions.filter(c => new Date(c).getTime() >= startOfWeek).length;
            } else { // 'day'
                const startOfToday = new Date(now).setHours(0, 0, 0, 0);
                currentCompletions = goal.completions.filter(c => new Date(c).getTime() >= startOfToday).length;
            }

            const progress = (currentCompletions / goal.target) * 100;
            return { current: currentCompletions, target: goal.target, progress: progress };
        }

        function renderPersonalGoalsChart() {
            if (personalGoals.length === 0) {
                personalGoalsChartContainer.style.display = 'none';
                return;
            }
            personalGoalsChartContainer.style.display = 'block';

            if (personalGoalsChart) {
                personalGoalsChart.destroy();
            }

            const labels = personalGoals.map(g => g.text);
            const data = personalGoals.map(g => calculatePersonalGoalProgress(g).progress);
            
            const style = getComputedStyle(document.documentElement);
            const primaryColor = style.getPropertyValue('--primary').trim();
            const successColor = style.getPropertyValue('--success').trim();
            const textColor = style.getPropertyValue('--text').trim();

            const backgroundColors = data.map(progress => progress >= 100 ? successColor : primaryColor);

            const ctx = document.getElementById('personalGoalsChart').getContext('2d');
            personalGoalsChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Progresso (%)',
                        data: data,
                        backgroundColor: backgroundColors,
                        borderRadius: 6,
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    indexAxis: 'y', // Horizontal bar chart
                    scales: {
                        x: {
                            beginAtZero: true,
                            max: 100,
                            ticks: { 
                                color: textColor,
                                callback: function(value) { return value + '%' }
                            }
                        },
                        y: { ticks: { color: textColor } }
                    },
                    plugins: {
                        legend: { display: false },
                        title: { display: false }
                    }
                }
            });
        }

        // --- Helper Functions ---
        function getStartOfWeek(date) {
            const d = new Date(date);
            const day = d.getDay();
            const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday as start of week
            return new Date(d.setDate(diff)).setHours(0, 0, 0, 0);
        }

        function isToday(someDate) {
            const today = new Date();
            const d = new Date(someDate);
            return d.getDate() === today.getDate() &&
                d.getMonth() === today.getMonth() &&
                d.getFullYear() === today.getFullYear();
        }

        // --- Image Handling Helper Functions ---
        function handleImagePreview(event, previewEl, containerEl) {
            const file = event.target.files[0];
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    previewEl.src = e.target.result;
                    containerEl.style.display = 'block';
                };
                reader.readAsDataURL(file);
            }
        }

        function removeImagePreview(previewEl, containerEl, inputEl) {
            previewEl.src = '#';
            containerEl.style.display = 'none';
            if (inputEl) inputEl.value = '';
        }

        function openImageViewer(url) {
            fullImageView.src = url;
            imageViewerModal.style.display = 'flex';
        }

        // --- Guided Journaling Function ---
        function handleGuidedJournal() {
            let prompts;
            if (selectedEmotion && emotions[selectedEmotion]) {
                const type = emotions[selectedEmotion].type;
                prompts = journalPrompts[type] || journalPrompts.general;
            } else {
                prompts = journalPrompts.general;
            }

            const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];

            if (emotionNote.value.trim() === '') {
                emotionNote.value = randomPrompt;
            } else {
                emotionNote.value += `\n\n${randomPrompt}`;
            }
            emotionNote.focus();
        }

        // --- Tag Functions ---
        function renderTagFilters() {
            const allTags = new Set();
            emotionHistory.forEach(entry => {
                if (entry.tags) {
                    entry.tags.forEach(tag => allTags.add(tag));
                }
            });

            if (allTags.size === 0) {
                tagFiltersContainer.style.display = 'none';
                return;
            }

            tagFiltersContainer.style.display = 'flex';
            let buttonsHTML = `<button class="btn btn-small ${!selectedTagFilter ? 'active' : ''}" data-tag="all">Todas as Tags</button>`;
            allTags.forEach(tag => {
                buttonsHTML += `<button class="btn btn-small ${selectedTagFilter === tag ? 'active' : ''}" data-tag="${tag}">${tag}</button>`;
            });
            tagFiltersContainer.innerHTML = buttonsHTML;
        }

        // --- Achievements Functions ---
        function checkAndUnlockAchievements() {
            const initialCount = unlockedAchievements.size;

            // FIRST_ENTRY
            if (emotionHistory.length >= 1) unlockedAchievements.add('FIRST_ENTRY');
            // WEEK_STREAK
            if (calculateStreak() >= 7) unlockedAchievements.add('WEEK_STREAK');
            // TEN_NOTES
            if (emotionHistory.filter(e => e.note && e.note.trim()).length >= 10) unlockedAchievements.add('TEN_NOTES');
            // FIVE_EMOTIONS
            if (new Set(emotionHistory.map(e => e.emotion)).size >= 5) unlockedAchievements.add('FIVE_EMOTIONS');
            // TEN_POSITIVE
            if (emotionHistory.filter(e => emotions[e.emotion]?.type === 'positive').length >= 10) unlockedAchievements.add('TEN_POSITIVE');
            // FIVE_TAGS
            const allTags = new Set();
            emotionHistory.forEach(e => e.tags?.forEach(tag => allTags.add(tag)));
            if (allTags.size >= 5) unlockedAchievements.add('FIVE_TAGS');
            // FIVE_IMAGES
            if (emotionHistory.filter(e => e.imageUrl).length >= 5) unlockedAchievements.add('FIVE_IMAGES');

            if (unlockedAchievements.size > initialCount) {
                saveUnlockedAchievements();
                // Find the newly unlocked achievement to show a toast
                const allAchievementKeys = Object.keys(achievements);
                const newlyUnlocked = allAchievementKeys.find(key => unlockedAchievements.has(key) && !JSON.parse(localStorage.getItem(UNLOCKED_ACHIEVEMENTS_KEY) || '[]').includes(key));
                if (newlyUnlocked) {
                    showAchievementToast(achievements[newlyUnlocked]);
                }
                renderAchievements();
            }
        }

        function renderAchievements() {
            achievementsList.innerHTML = '';
            for (const key in achievements) {
                const achievement = achievements[key];
                const isUnlocked = unlockedAchievements.has(key);

                const li = document.createElement('li');
                li.className = `achievement-item ${isUnlocked ? 'unlocked' : 'locked'}`;
                li.title = isUnlocked ? 'Desbloqueado!' : 'Bloqueado';

                li.innerHTML = `
                    <div class="achievement-icon">${achievement.icon}</div>
                    <div class="achievement-details">
                        <h4>${achievement.title}</h4>
                        <p>${achievement.description}</p>
                    </div>
                `;
                achievementsList.appendChild(li);
            }
        }

        function showAchievementToast(achievement) {
            const toast = document.createElement('div');
            toast.className = 'toast';
            toast.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 1.5rem;">🏆</span>
                    <div>
                        <h4 style="margin: 0; font-weight: 600;">Conquista Desbloqueada!</h4>
                        <p style="margin: 0; font-size: 0.9rem;">${achievement.title}</p>
                    </div>
                </div>
            `;
            toastContainer.appendChild(toast);

            setTimeout(() => {
                toast.classList.add('show');
            }, 100);

            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 400);
            }, 4000);
        }

        // --- Tag Analysis Chart ---
        function renderTagAnalysisSection() {
            const allTags = new Set();
            emotionHistory.forEach(entry => entry.tags?.forEach(tag => allTags.add(tag)));

            if (allTags.size === 0) {
                tagAnalysisContainer.innerHTML = '';
                return;
            }

            let optionsHTML = '<option value="">-- Selecione uma tag --</option>';
            allTags.forEach(tag => {
                optionsHTML += `<option value="${tag}">${tag}</option>`;
            });

            tagAnalysisContainer.innerHTML = `
                <hr style="margin: 25px 0; border-color: var(--border);">
                <h3>Análise por Tag</h3>
                <p>Selecione uma tag para ver a distribuição de emoções associada a ela.</p>
                <div class="form-group" style="margin-top: 15px;">
                    <select id="tagAnalysisSelect" class="form-control">${optionsHTML}</select>
                </div>
                <div id="tagChartContainer" style="display: none; position: relative; height: 300px; margin-top: 20px;">
                    <canvas id="tagAnalysisChart"></canvas>
                </div>
            `;
        }

        function renderTagAnalysisChart(tag) {
            const tagChartContainer = document.getElementById('tagChartContainer');

            if (tagAnalysisChart) {
                tagAnalysisChart.destroy();
            }

            if (!tag) {
                tagChartContainer.style.display = 'none';
                return;
            }

            const entriesWithTag = emotionHistory.filter(entry => entry.tags && entry.tags.includes(tag));
            
            if (entriesWithTag.length === 0) {
                tagChartContainer.style.display = 'none';
                return;
            }

            const emotionCount = {};
            entriesWithTag.forEach(entry => {
                emotionCount[entry.emotion] = (emotionCount[entry.emotion] || 0) + 1;
            });

            const labels = Object.keys(emotionCount);
            const data = Object.values(emotionCount);
            const backgroundColors = labels.map(emotion => getColorForEmotion(emotion));

            tagChartContainer.style.display = 'block';
            const ctx = document.getElementById('tagAnalysisChart').getContext('2d');

            tagAnalysisChart = new Chart(ctx, {
                type: 'pie',
                data: {
                    labels: labels,
                    datasets: [{
                        data: data,
                        backgroundColor: backgroundColors,
                        borderColor: 'var(--card-bg)',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'right', labels: { color: 'var(--text)' } },
                        title: { display: true, text: `Emoções para a Tag #${tag}`, color: 'var(--text)', font: { size: 16 } }
                    }
                }
            });
        }

        // --- Personal Goals Functions ---
        function renderPersonalGoals() {
            personalGoalsList.innerHTML = '';
            if (personalGoals.length === 0) {
                personalGoalsList.innerHTML = '<p class="history-list-empty" style="padding: 10px 0;">Adicione objetivos pessoais para acompanhar seu progresso!</p>';
                return;
            }

            personalGoals.forEach(goal => {
                const { current, target, progress } = calculatePersonalGoalProgress(goal);
                const isCompletedForToday = goal.completions.some(c => isToday(c));

                const li = document.createElement('li');
                li.className = 'goal-item personal-goal-item';
                if (current >= target) {
                    li.classList.add('completed');
                }

                li.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 15px; width: 100%;">
                        <div class="goal-info">
                            <span class="goal-icon">🎯</span>
                            <span>${goal.text}</span>
                        </div>
                        <button class="btn btn-secondary btn-small complete-personal-goal-btn" data-goal-id="${goal.id}" ${isCompletedForToday ? 'disabled' : ''}>
                            ${isCompletedForToday ? 'Feito ✓' : 'Feito Hoje'}
                        </button>
                    </div>
                    <div class="goal-progress">
                        <div class="goal-progress-bar-container">
                            <div class="goal-progress-bar" style="width: ${progress}%;"></div>
                        </div>
                        <span class="goal-progress-text">${current} / ${target}</span>
                    </div>
                `;
                personalGoalsList.appendChild(li);
            });
        }

        function renderPersonalGoalsManagementList() {
            personalGoalsManagementList.innerHTML = '';
            if (personalGoals.length === 0) {
                personalGoalsManagementList.innerHTML = '<p class="history-list-empty" style="padding: 10px 0;">Nenhum objetivo pessoal adicionado.</p>';
                return;
            }

            personalGoals.forEach(goal => {
                const li = document.createElement('li');
                li.className = 'emotions-manage-item';
                li.innerHTML = `
                    <span class="emotion-emoji">🎯</span>
                    <span class="emotion-name">${goal.text} (${goal.target}x por ${goal.frequency === 'week' ? 'semana' : 'dia'})</span>
                    <button class="delete-emotion-btn" data-goal-id="${goal.id}">&times;</button>
                `;
                personalGoalsManagementList.appendChild(li);
            });
        }

        function handleAddPersonalGoal(event) {
            event.preventDefault();
            const textInput = document.getElementById('personalGoalText');
            const targetInput = document.getElementById('personalGoalTarget');
            const frequencyInput = document.getElementById('personalGoalFrequency');

            const newGoal = {
                id: Date.now().toString(),
                text: textInput.value.trim(),
                target: parseInt(targetInput.value, 10),
                frequency: frequencyInput.value,
                completions: []
            };

            if (!newGoal.text || !newGoal.target) {
                alert('Por favor, preencha todos os campos.');
                return;
            }

            personalGoals.push(newGoal);
            savePersonalGoals();
            renderPersonalGoals();
            renderPersonalGoalsManagementList();
            addPersonalGoalForm.reset();
        }

        function handleDeletePersonalGoal(event) {
            if (!event.target.classList.contains('delete-emotion-btn')) return;
            const goalId = event.target.dataset.goalId;
            if (!goalId) return;

            if (confirm('Tem certeza que deseja excluir este objetivo?')) {
                personalGoals = personalGoals.filter(goal => goal.id !== goalId);
                savePersonalGoals();
                renderPersonalGoals();
                renderPersonalGoalsManagementList();
            }
        }

        function handleCompletePersonalGoal(event) {
            if (!event.target.classList.contains('complete-personal-goal-btn')) return;
            const goalId = event.target.dataset.goalId;
            const goal = personalGoals.find(g => g.id === goalId);
            if (!goal) return;

            goal.completions.push(new Date().toISOString());
            savePersonalGoals();
            renderPersonalGoals();
            renderPersonalGoalsChart();
        }

        function calculatePersonalGoalProgress(goal) {
            const now = new Date();
            let currentCompletions = 0;

            if (goal.frequency === 'week') {
                const startOfWeek = getStartOfWeek(now);
                currentCompletions = goal.completions.filter(c => new Date(c).getTime() >= startOfWeek).length;
            } else { // 'day'
                const startOfToday = new Date(now).setHours(0, 0, 0, 0);
                currentCompletions = goal.completions.filter(c => new Date(c).getTime() >= startOfToday).length;
            }

            const progress = (currentCompletions / goal.target) * 100;
            return { current: currentCompletions, target: goal.target, progress: progress };
        }

        function renderPersonalGoalsChart() {
            if (personalGoals.length === 0) {
                personalGoalsChartContainer.style.display = 'none';
                return;
            }
            personalGoalsChartContainer.style.display = 'block';

            if (personalGoalsChart) {
                personalGoalsChart.destroy();
            }

            const labels = personalGoals.map(g => g.text);
            const data = personalGoals.map(g => calculatePersonalGoalProgress(g).progress);
            
            const style = getComputedStyle(document.documentElement);
            const primaryColor = style.getPropertyValue('--primary').trim();
            const successColor = style.getPropertyValue('--success').trim();
            const textColor = style.getPropertyValue('--text').trim();

            const backgroundColors = data.map(progress => progress >= 100 ? successColor : primaryColor);

            const ctx = document.getElementById('personalGoalsChart').getContext('2d');
            personalGoalsChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Progresso (%)',
                        data: data,
                        backgroundColor: backgroundColors,
                        borderRadius: 6,
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    indexAxis: 'y', // Horizontal bar chart
                    scales: {
                        x: {
                            beginAtZero: true,
                            max: 100,
                            ticks: { 
                                color: textColor,
                                callback: function(value) { return value + '%' }
                            }
                        },
                        y: { ticks: { color: textColor } }
                    },
                    plugins: {
                        legend: { display: false },
                        title: { display: false }
                    }
                }
            });
        }

        // --- Helper Functions ---
        function getStartOfWeek(date) {
            const d = new Date(date);
            const day = d.getDay();
            const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday as start of week
            return new Date(d.setDate(diff)).setHours(0, 0, 0, 0);
        }

        function isToday(someDate) {
            const today = new Date();
            const d = new Date(someDate);
            return d.getDate() === today.getDate() &&
                d.getMonth() === today.getMonth() &&
                d.getFullYear() === today.getFullYear();
        }

        // --- Image Handling Helper Functions ---
        function handleImagePreview(event, previewEl, containerEl) {
            const file = event.target.files[0];
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    previewEl.src = e.target.result;
                    containerEl.style.display = 'block';
                };
                reader.readAsDataURL(file);
            }
        }

        function removeImagePreview(previewEl, containerEl, inputEl) {
            previewEl.src = '#';
            containerEl.style.display = 'none';
            if (inputEl) inputEl.value = '';
        }

        function openImageViewer(url) {
            fullImageView.src = url;
            imageViewerModal.style.display = 'flex';
        }

        // --- Guided Journaling Function ---
        function handleGuidedJournal() {
            let prompts;
            if (selectedEmotion && emotions[selectedEmotion]) {
                const type = emotions[selectedEmotion].type;
                prompts = journalPrompts[type] || journalPrompts.general;
            } else {
                prompts = journalPrompts.general;
            }

            const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];

            if (emotionNote.value.trim() === '') {
                emotionNote.value = randomPrompt;
            } else {
                emotionNote.value += `\n\n${randomPrompt}`;
            }
            emotionNote.focus();
        }

        // --- Tag Functions ---
        function renderTagFilters() {
            const allTags = new Set();
            emotionHistory.forEach(entry => {
                if (entry.tags) {
                    entry.tags.forEach(tag => allTags.add(tag));
                }
            });

            if (allTags.size === 0) {
                tagFiltersContainer.style.display = 'none';
                return;
            }

            tagFiltersContainer.style.display = 'flex';
            let buttonsHTML = `<button class="btn btn-small ${!selectedTagFilter ? 'active' : ''}" data-tag="all">Todas as Tags</button>`;
            allTags.forEach(tag => {
                buttonsHTML += `<button class="btn btn-small ${selectedTagFilter === tag ? 'active' : ''}" data-tag="${tag}">${tag}</button>`;
            });
            tagFiltersContainer.innerHTML = buttonsHTML;
        }

        // --- Achievements Functions ---
        function checkAndUnlockAchievements() {
            const initialCount = unlockedAchievements.size;

            // FIRST_ENTRY
            if (emotionHistory.length >= 1) unlockedAchievements.add('FIRST_ENTRY');
            // WEEK_STREAK
            if (calculateStreak() >= 7) unlockedAchievements.add('WEEK_STREAK');
            // TEN_NOTES
            if (emotionHistory.filter(e => e.note && e.note.trim()).length >= 10) unlockedAchievements.add('TEN_NOTES');
            // FIVE_EMOTIONS
            if (new Set(emotionHistory.map(e => e.emotion)).size >= 5) unlockedAchievements.add('FIVE_EMOTIONS');
            // TEN_POSITIVE
            if (emotionHistory.filter(e => emotions[e.emotion]?.type === 'positive').length >= 10) unlockedAchievements.add('TEN_POSITIVE');
            // FIVE_TAGS
            const allTags = new Set();
            emotionHistory.forEach(e => e.tags?.forEach(tag => allTags.add(tag)));
            if (allTags.size >= 5) unlockedAchievements.add('FIVE_TAGS');
            // FIVE_IMAGES
            if (emotionHistory.filter(e => e.imageUrl).length >= 5) unlockedAchievements.add('FIVE_IMAGES');

            if (unlockedAchievements.size > initialCount) {
                saveUnlockedAchievements();
                // Find the newly unlocked achievement to show a toast
                const allAchievementKeys = Object.keys(achievements);
                const newlyUnlocked = allAchievementKeys.find(key => unlockedAchievements.has(key) && !JSON.parse(localStorage.getItem(UNLOCKED_ACHIEVEMENTS_KEY) || '[]').includes(key));
                if (newlyUnlocked) {
                    showAchievementToast(achievements[newlyUnlocked]);
                }
                renderAchievements();
            }
        }

        function renderAchievements() {
            achievementsList.innerHTML = '';
            for (const key in achievements) {
                const achievement = achievements[key];
                const isUnlocked = unlockedAchievements.has(key);

                const li = document.createElement('li');
                li.className = `achievement-item ${isUnlocked ? 'unlocked' : 'locked'}`;
                li.title = isUnlocked ? 'Desbloqueado!' : 'Bloqueado';

                li.innerHTML = `
                    <div class="achievement-icon">${achievement.icon}</div>
                    <div class="achievement-details">
                        <h4>${achievement.title}</h4>
                        <p>${achievement.description}</p>
                    </div>
                `;
                achievementsList.appendChild(li);
            }
        }

        function showAchievementToast(achievement) {
            const toast = document.createElement('div');
            toast.className = 'toast';
            toast.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 1.5rem;">🏆</span>
                    <div>
                        <h4 style="margin: 0; font-weight: 600;">Conquista Desbloqueada!</h4>
                        <p style="margin: 0; font-size: 0.9rem;">${achievement.title}</p>
                    </div>
                </div>
            `;
            toastContainer.appendChild(toast);

            setTimeout(() => {
                toast.classList.add('show');
            }, 100);

            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 400);
            }, 4000);
        }

        // --- Tag Analysis Chart ---
        function renderTagAnalysisSection() {
            const allTags = new Set();
            emotionHistory.forEach(entry => entry.tags?.forEach(tag => allTags.add(tag)));

            if (allTags.size === 0) {
                tagAnalysisContainer.innerHTML = '';
                return;
            }

            let optionsHTML = '<option value="">-- Selecione uma tag --</option>';
            allTags.forEach(tag => {
                optionsHTML += `<option value="${tag}">${tag}</option>`;
            });

            tagAnalysisContainer.innerHTML = `
                <hr style="margin: 25px 0; border-color: var(--border);">
                <h3>Análise por Tag</h3>
                <p>Selecione uma tag para ver a distribuição de emoções associada a ela.</p>
                <div class="form-group" style="margin-top: 15px;">
                    <select id="tagAnalysisSelect" class="form-control">${optionsHTML}</select>
                </div>
                <div id="tagChartContainer" style="display: none; position: relative; height: 300px; margin-top: 20px;">
                    <canvas id="tagAnalysisChart"></canvas>
                </div>
            `;
        }

        function renderTagAnalysisChart(tag) {
            const tagChartContainer = document.getElementById('tagChartContainer');

            if (tagAnalysisChart) {
                tagAnalysisChart.destroy();
            }

            if (!tag) {
                tagChartContainer.style.display = 'none';
                return;
            }

            const entriesWithTag = emotionHistory.filter(entry => entry.tags && entry.tags.includes(tag));
            
            if (entriesWithTag.length === 0) {
                tagChartContainer.style.display = 'none';
                return;
            }

            const emotionCount = {};
            entriesWithTag.forEach(entry => {
                emotionCount[entry.emotion] = (emotionCount[entry.emotion] || 0) + 1;
            });

            const labels = Object.keys(emotionCount);
            const data = Object.values(emotionCount);
            const backgroundColors = labels.map(emotion => getColorForEmotion(emotion));

            tagChartContainer.style.display = 'block';
            const ctx = document.getElementById('tagAnalysisChart').getContext('2d');

            tagAnalysisChart = new Chart(ctx, {
                type: 'pie',
                data: {
                    labels: labels,
                    datasets: [{
                        data: data,
                        backgroundColor: backgroundColors,
                        borderColor: 'var(--card-bg)',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'right', labels: { color: 'var(--text)' } },
                        title: { display: true, text: `Emoções para a Tag #${tag}`, color: 'var(--text)', font: { size: 16 } }
                    }
                }
            });
        }

        // --- Personal Goals Functions ---
        function renderPersonalGoals() {
            personalGoalsList.innerHTML = '';
            if (personalGoals.length === 0) {
                personalGoalsList.innerHTML = '<p class="history-list-empty" style="padding: 10px 0;">Adicione objetivos pessoais para acompanhar seu progresso!</p>';
                return;
            }

            personalGoals.forEach(goal => {
                const { current, target, progress } = calculatePersonalGoalProgress(goal);
                const isCompletedForToday = goal.completions.some(c => isToday(c));

                const li = document.createElement('li');
                li.className = 'goal-item personal-goal-item';
                if (current >= target) {
                    li.classList.add('completed');
                }

                li.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 15px; width: 100%;">
                        <div class="goal-info">
                            <span class="goal-icon">🎯</span>
                            <span>${goal.text}</span>
                        </div>
                        <button class="btn btn-secondary btn-small complete-personal-goal-btn" data-goal-id="${goal.id}" ${isCompletedForToday ? 'disabled' : ''}>
                            ${isCompletedForToday ? 'Feito ✓' : 'Feito Hoje'}
                        </button>
                    </div>
                    <div class="goal-progress">
                        <div class="goal-progress-bar-container">
                            <div class="goal-progress-bar" style="width: ${progress}%;"></div>
                        </div>
                        <span class="goal-progress-text">${current} / ${target}</span>
                    </div>
                `;
                personalGoalsList.appendChild(li);
            });
        }

        function renderPersonalGoalsManagementList() {
            personalGoalsManagementList.innerHTML = '';
            if (personalGoals.length === 0) {
                personalGoalsManagementList.innerHTML = '<p class="history-list-empty" style="padding: 10px 0;">Nenhum objetivo pessoal adicionado.</p>';
                return;
            }

            personalGoals.forEach(goal => {
                const li = document.createElement('li');
                li.className = 'emotions-manage-item';
                li.innerHTML = `
                    <span class="emotion-emoji">🎯</span>
                    <span class="emotion-name">${goal.text} (${goal.target}x por ${goal.frequency === 'week' ? 'semana' : 'dia'})</span>
                    <button class="delete-emotion-btn" data-goal-id="${goal.id}">&times;</button>
                `;
                personalGoalsManagementList.appendChild(li);
            });
        }

        function handleAddPersonalGoal(event) {
            event.preventDefault();
            const textInput = document.getElementById('personalGoalText');
            const targetInput = document.getElementById('personalGoalTarget');
            const frequencyInput = document.getElementById('personalGoalFrequency');

            const newGoal = {
                id: Date.now().toString(),
                text: textInput.value.trim(),
                target: parseInt(targetInput.value, 10),
                frequency: frequencyInput.value,
                completions: []
            };

            if (!newGoal.text || !newGoal.target) {
                alert('Por favor, preencha todos os campos.');
                return;
            }

            personalGoals.push(newGoal);
            savePersonalGoals();
            renderPersonalGoals();
            renderPersonalGoalsManagementList();
            addPersonalGoalForm.reset();
        }

        function handleDeletePersonalGoal(event) {
            if (!event.target.classList.contains('delete-emotion-btn')) return;
            const goalId = event.target.dataset.goalId;
            if (!goalId) return;

            if (confirm('Tem certeza que deseja excluir este objetivo?')) {
                personalGoals = personalGoals.filter(goal => goal.id !== goalId);
                savePersonalGoals();
                renderPersonalGoals();
                renderPersonalGoalsManagementList();
            }
        }

        function handleCompletePersonalGoal(event) {
            if (!event.target.classList.contains('complete-personal-goal-btn')) return;
            const goalId = event.target.dataset.goalId;
            const goal = personalGoals.find(g => g.id === goalId);
            if (!goal) return;

            goal.completions.push(new Date().toISOString());
            savePersonalGoals();
            renderPersonalGoals();
            renderPersonalGoalsChart();
        }

        function calculatePersonalGoalProgress(goal) {
            const now = new Date();
            let currentCompletions = 0;

            if (goal.frequency === 'week') {
                const startOfWeek = getStartOfWeek(now);
                currentCompletions = goal.completions.filter(c => new Date(c).getTime() >= startOfWeek).length;
            } else { // 'day'
                const startOfToday = new Date(now).setHours(0, 0, 0, 0);
                currentCompletions = goal.completions.filter(c => new Date(c).getTime() >= startOfToday).length;
            }

            const progress = (currentCompletions / goal.target) * 100;
            return { current: currentCompletions, target: goal.target, progress: progress };
        }

        function renderPersonalGoalsChart() {
            if (personalGoals.length === 0) {
                personalGoalsChartContainer.style.display = 'none';
                return;
            }
            personalGoalsChartContainer.style.display = 'block';

            if (personalGoalsChart) {
                personalGoalsChart.destroy();
            }

            const labels = personalGoals.map(g => g.text);
            const data = personalGoals.map(g => calculatePersonalGoalProgress(g).progress);
            
            const style = getComputedStyle(document.documentElement);
            const primaryColor = style.getPropertyValue('--primary').trim();
            const successColor = style.getPropertyValue('--success').trim();
            const textColor = style.getPropertyValue('--text').trim();

            const backgroundColors = data.map(progress => progress >= 100 ? successColor : primaryColor);

            const ctx = document.getElementById('personalGoalsChart').getContext('2d');
            personalGoalsChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Progresso (%)',
                        data: data,
                        backgroundColor: backgroundColors,
                        borderRadius: 6,
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    indexAxis: 'y', // Horizontal bar chart
                    scales: {
                        x: {
                            beginAtZero: true,
                            max: 100,
                            ticks: { 
                                color: textColor,
                                callback: function(value) { return value + '%' }
                            }
                        },
                        y: { ticks: { color: textColor } }
                    },
                    plugins: {
                        legend: { display: false },
                        title: { display: false }
                    }
                }
            });
        }

        // --- Helper Functions ---
        function getStartOfWeek(date) {
            const d = new Date(date);
            const day = d.getDay();
            const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday as start of week
            return new Date(d.setDate(diff)).setHours(0, 0, 0, 0);
        }

        function isToday(someDate) {
            const today = new Date();
            const d = new Date(someDate);
            return d.getDate() === today.getDate() &&
                d.getMonth() === today.getMonth() &&
                d.getFullYear() === today.getFullYear();
        }

        // --- Image Handling Helper Functions ---
        function handleImagePreview(event, previewEl, containerEl) {
            const file = event.target.files[0];
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    previewEl.src = e.target.result;
                    containerEl.style.display = 'block';
                };
                reader.readAsDataURL(file);
            }
        }

        function removeImagePreview(previewEl, containerEl, inputEl) {
            previewEl.src = '#';
            containerEl.style.display = 'none';
            if (inputEl) inputEl.value = '';
        }

        function openImageViewer(url) {
            fullImageView.src = url;
            imageViewerModal.style.display = 'flex';
        }

        // --- Guided Journaling Function ---
        function handleGuidedJournal() {
            let prompts;
            if (selectedEmotion && emotions[selectedEmotion]) {
                const type = emotions[selectedEmotion].type;
                prompts = journalPrompts[type] || journalPrompts.general;
            } else {
                prompts = journalPrompts.general;
            }

            const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];

            if (emotionNote.value.trim() === '') {
                emotionNote.value = randomPrompt;
            } else {
                emotionNote.value += `\n\n${randomPrompt}`;
            }
            emotionNote.focus();
        }

        // --- Tag Functions ---
        function renderTagFilters() {
            const allTags = new Set();
            emotionHistory.forEach(entry => {
                if (entry.tags) {
                    entry.tags.forEach(tag => allTags.add(tag));
                }
            });

            if (allTags.size === 0) {
                tagFiltersContainer.style.display = 'none';
                return;
            }

            tagFiltersContainer.style.display = 'flex';
            let buttonsHTML = `<button class="btn btn-small ${!selectedTagFilter ? 'active' : ''}" data-tag="all">Todas as Tags</button>`;
            allTags.forEach(tag => {
                buttonsHTML += `<button class="btn btn-small ${selectedTagFilter === tag ? 'active' : ''}" data-tag="${tag}">${tag}</button>`;
            });
            tagFiltersContainer.innerHTML = buttonsHTML;
        }

        // --- Achievements Functions ---
        function checkAndUnlockAchievements() {
            const initialCount = unlockedAchievements.size;

            // FIRST_ENTRY
            if (emotionHistory.length >= 1) unlockedAchievements.add('FIRST_ENTRY');
            // WEEK_STREAK
            if (calculateStreak() >= 7) unlockedAchievements.add('WEEK_STREAK');
            // TEN_NOTES
            if (emotionHistory.filter(e => e.note && e.note.trim()).length >= 10) unlockedAchievements.add('TEN_NOTES');
            // FIVE_EMOTIONS
            if (new Set(emotionHistory.map(e => e.emotion)).size >= 5) unlockedAchievements.add('FIVE_EMOTIONS');
            // TEN_POSITIVE
            if (emotionHistory.filter(e => emotions[e.emotion]?.type === 'positive').length >= 10) unlockedAchievements.add('TEN_POSITIVE');
            // FIVE_TAGS
            const allTags = new Set();
            emotionHistory.forEach(e => e.tags?.forEach(tag => allTags.add(tag)));
            if (allTags.size >= 5) unlockedAchievements.add('FIVE_TAGS');
            // FIVE_IMAGES
            if (emotionHistory.filter(e => e.imageUrl).length >= 5) unlockedAchievements.add('FIVE_IMAGES');

            if (unlockedAchievements.size > initialCount) {
                saveUnlockedAchievements();
                // Find the newly unlocked achievement to show a toast
                const allAchievementKeys = Object.keys(achievements);
                const newlyUnlocked = allAchievementKeys.find(key => unlockedAchievements.has(key) && !JSON.parse(localStorage.getItem(UNLOCKED_ACHIEVEMENTS_KEY) || '[]').includes(key));
                if (newlyUnlocked) {
                    showAchievementToast(achievements[newlyUnlocked]);
                }
                renderAchievements();
            }
        }

        function renderAchievements() {
            achievementsList.innerHTML = '';
            for (const key in achievements) {
                const achievement = achievements[key];
                const isUnlocked = unlockedAchievements.has(key);

                const li = document.createElement('li');
                li.className = `achievement-item ${isUnlocked ? 'unlocked' : 'locked'}`;
                li.title = isUnlocked ? 'Desbloqueado!' : 'Bloqueado';

                li.innerHTML = `
                    <div class="achievement-icon">${achievement.icon}</div>
                    <div class="achievement-details">
                        <h4>${achievement.title}</h4>
                        <p>${achievement.description}</p>
                    </div>
                `;
                achievementsList.appendChild(li);
            }
        }

        function showAchievementToast(achievement) {
            const toast = document.createElement('div');
            toast.className = 'toast';
            toast.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 1.5rem;">🏆</span>
                    <div>
                        <h4 style="margin: 0; font-weight: 600;">Conquista Desbloqueada!</h4>
                        <p style="margin: 0; font-size: 0.9rem;">${achievement.title}</p>
                    </div>
                </div>
            `;
            toastContainer.appendChild(toast);

            setTimeout(() => {
                toast.classList.add('show');
            }, 100);

            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 400);
            }, 4000);
        }

        // --- Tag Analysis Chart ---
        function renderTagAnalysisSection() {
            const allTags = new Set();
            emotionHistory.forEach(entry => entry.tags?.forEach(tag => allTags.add(tag)));

            if (allTags.size === 0) {
                tagAnalysisContainer.innerHTML = '';
                return;
            }

            let optionsHTML = '<option value="">-- Selecione uma tag --</option>';
            allTags.forEach(tag => {
                optionsHTML += `<option value="${tag}">${tag}</option>`;
            });

            tagAnalysisContainer.innerHTML = `
                <hr style="margin: 25px 0; border-color: var(--border);">
                <h3>Análise por Tag</h3>
                <p>Selecione uma tag para ver a distribuição de emoções associada a ela.</p>
                <div class="form-group" style="margin-top: 15px;">
                    <select id="tagAnalysisSelect" class="form-control">${optionsHTML}</select>
                </div>
                <div id="tagChartContainer" style="display: none; position: relative; height: 300px; margin-top: 20px;">
                    <canvas id="tagAnalysisChart"></canvas>
                </div>
            `;
        }

        function renderTagAnalysisChart(tag) {
            const tagChartContainer = document.getElementById('tagChartContainer');

            if (tagAnalysisChart) {
                tagAnalysisChart.destroy();
            }

            if (!tag) {
                tagChartContainer.style.display = 'none';
                return;
            }

            const entriesWithTag = emotionHistory.filter(entry => entry.tags && entry.tags.includes(tag));
            
            if (entriesWithTag.length === 0) {
                tagChartContainer.style.display = 'none';
                return;
            }

            const emotionCount = {};
            entriesWithTag.forEach(entry => {
                emotionCount[entry.emotion] = (emotionCount[entry.emotion] || 0) + 1;
            });

            const labels = Object.keys(emotionCount);
            const data = Object.values(emotionCount);
            const backgroundColors = labels.map(emotion => getColorForEmotion(emotion));

            tagChartContainer.style.display = 'block';
            const ctx = document.getElementById('tagAnalysisChart').getContext('2d');

            tagAnalysisChart = new Chart(ctx, {
                type: 'pie',
                data: {
                    labels: labels,
                    datasets: [{
                        data: data,
                        backgroundColor: backgroundColors,
                        borderColor: 'var(--card-bg)',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'right', labels: { color: 'var(--text)' } },
                        title: { display: true, text: `Emoções para a Tag #${tag}`, color: 'var(--text)', font: { size: 16 } }
                    }
                }
            });
        }

        // --- Personal Goals Functions ---
        function renderPersonalGoals() {
            personalGoalsList.innerHTML = '';
            if (personalGoals.length === 0) {
                personalGoalsList.innerHTML = '<p class="history-list-empty" style="padding: 10px 0;">Adicione objetivos pessoais para acompanhar seu progresso!</p>';
                return;
            }

            personalGoals.forEach(goal => {
                const { current, target, progress } = calculatePersonalGoalProgress(goal);
                const isCompletedForToday = goal.completions.some(c => isToday(c));

                const li = document.createElement('li');
                li.className = 'goal-item personal-goal-item';
                if (current >= target) {
                    li.classList.add('completed');
                }

                li.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 15px; width: 100%;">
                        <div class="goal-info">
                            <span class="goal-icon">🎯</span>
                            <span>${goal.text}</span>
                        </div>
                        <button class="btn btn-secondary btn-small complete-personal-goal-btn" data-goal-id="${goal.id}" ${isCompletedForToday ? 'disabled' : ''}>
                            ${isCompletedForToday ? 'Feito ✓' : 'Feito Hoje'}
                        </button>
                    </div>
                    <div class="goal-progress">
                        <div class="goal-progress-bar-container">
                            <div class="goal-progress-bar" style="width: ${progress}%;"></div>
                        </div>
                        <span class="goal-progress-text">${current} / ${target}</span>
                    </div>
                `;
                personalGoalsList.appendChild(li);
            });
        }

        function renderPersonalGoalsManagementList() {
            personalGoalsManagementList.innerHTML = '';
            if (personalGoals.length === 0) {
                personalGoalsManagementList.innerHTML = '<p class="history-list-empty" style="padding: 10px 0;">Nenhum objetivo pessoal adicionado.</p>';
                return;
            }

            personalGoals.forEach(goal => {
                const li = document.createElement('li');
                li.className = 'emotions-manage-item';
                li.innerHTML = `
                    <span class="emotion-emoji">🎯</span>
                    <span class="emotion-name">${goal.text} (${goal.target}x por ${goal.frequency === 'week' ? 'semana' : 'dia'})</span>
                    <button class="delete-emotion-btn" data-goal-id="${goal.id}">&times;</button>
                `;
                personalGoalsManagementList.appendChild(li);
            });
        }

        function handleAddPersonalGoal(event) {
            event.preventDefault();
            const textInput = document.getElementById('personalGoalText');
            const targetInput = document.getElementById('personalGoalTarget');
            const frequencyInput = document.getElementById('personalGoalFrequency');

            const newGoal = {
                id: Date.now().toString(),
                text: textInput.value.trim(),
                target: parseInt(targetInput.value, 10),
                frequency: frequencyInput.value,
                completions: []
            };

            if (!newGoal.text || !newGoal.target) {
                alert('Por favor, preencha todos os campos.');
                return;
            }

            personalGoals.push(newGoal);
            savePersonalGoals();
            renderPersonalGoals();
            renderPersonalGoalsManagementList();
            addPersonalGoalForm.reset();
        }

        function handleDeletePersonalGoal(event) {
            if (!event.target.classList.contains('delete-emotion-btn')) return;
            const goalId = event.target.dataset.goalId;
            if (!goalId) return;

            if (confirm('Tem certeza que deseja excluir este objetivo?')) {
                personalGoals = personalGoals.filter(goal => goal.id !== goalId);
                savePersonalGoals();
                renderPersonalGoals();
                renderPersonalGoalsManagementList();
            }
        }

        function handleCompletePersonalGoal(event) {
            if (!event.target.classList.contains('complete-personal-goal-btn')) return;
            const goalId = event.target.dataset.goalId;
            const goal = personalGoals.find(g => g.id === goalId);
            if (!goal) return;

            goal.completions.push(new Date().toISOString());
            savePersonalGoals();
            renderPersonalGoals();
            renderPersonalGoalsChart();
        }

        function calculatePersonalGoalProgress(goal) {
            const now = new Date();
            let currentCompletions = 0;

            if (goal.frequency === 'week') {
                const startOfWeek = getStartOfWeek(now);
                currentCompletions = goal.completions.filter(c => new Date(c).getTime() >= startOfWeek).length;
            } else { // 'day'
                const startOfToday = new Date(now).setHours(0, 0, 0, 0);
                currentCompletions = goal.completions.filter(c => new Date(c).getTime() >= startOfToday).length;
            }

            const progress = (currentCompletions / goal.target) * 100;
            return { current: currentCompletions, target: goal.target, progress: progress };
        }

        function renderPersonalGoalsChart() {
            if (personalGoals.length === 0) {
                personalGoalsChartContainer.style.display = 'none';
                return;
            }
            personalGoalsChartContainer.style.display = 'block';

            if (personalGoalsChart) {
                personalGoalsChart.destroy();
            }

            const labels = personalGoals.map(g => g.text);
            const data = personalGoals.map(g => calculatePersonalGoalProgress(g).progress);
            
            const style = getComputedStyle(document.documentElement);
            const primaryColor = style.getPropertyValue('--primary').trim();
            const successColor = style.getPropertyValue('--success').trim();
            const textColor = style.getPropertyValue('--text').trim();

            const backgroundColors = data.map(progress => progress >= 100 ? successColor : primaryColor);

            const ctx = document.getElementById('personalGoalsChart').getContext('2d');
            personalGoalsChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Progresso (%)',
                        data: data,
                        backgroundColor: backgroundColors,
                        borderRadius: 6,
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    indexAxis: 'y', // Horizontal bar chart
                    scales: {
                        x: {
                            beginAtZero: true,
                            max: 100,
                            ticks: { 
                                color: textColor,
                                callback: function(value) { return value + '%' }
                            }
                        },
                        y: { ticks: { color: textColor } }
                    },
                    plugins: {
                        legend: { display: false },
                        title: { display: false }
                    }
                }
            });
        }

        // --- Helper Functions ---
        function getStartOfWeek(date) {
            const d = new Date(date);
            const day = d.getDay();
            const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday as start of week
            return new Date(d.setDate(diff)).setHours(0, 0, 0, 0);
        }

        function isToday(someDate) {
            const today = new Date();
            const d = new Date(someDate);
            return d.getDate() === today.getDate() &&
                d.getMonth() === today.getMonth() &&
                d.getFullYear() === today.getFullYear();
        }

        // --- Image Handling Helper Functions ---
        function handleImagePreview(event, previewEl, containerEl) {
            const file = event.target.files[0];
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    previewEl.src = e.target.result;
                    containerEl.style.display = 'block';
                };
                reader.readAsDataURL(file);
            }
        }

        function removeImagePreview(previewEl, containerEl, inputEl) {
            previewEl.src = '#';
            containerEl.style.display = 'none';
            if (inputEl) inputEl.value = '';
        }

        function openImageViewer(url) {
            fullImageView.src = url;
            imageViewerModal.style.display = 'flex';
        }

        // --- Guided Journaling Function ---
        function handleGuidedJournal() {
            let prompts;
            if (selectedEmotion && emotions[selectedEmotion]) {
                const type = emotions[selectedEmotion].type;
                prompts = journalPrompts[type] || journalPrompts.general;
            } else {
                prompts = journalPrompts.general;
            }

            const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];

            if (emotionNote.value.trim() === '') {
                emotionNote.value = randomPrompt;
            } else {
                emotionNote.value += `\n\n${randomPrompt}`;
            }
            emotionNote.focus();
        }

        // --- Tag Functions ---
        function renderTagFilters() {
            const allTags = new Set();
            emotionHistory.forEach(entry => {
                if (entry.tags) {
                    entry.tags.forEach(tag => allTags.add(tag));
                }
            });

            if (allTags.size === 0) {
                tagFiltersContainer.style.display = 'none';
                return;
            }

            tagFiltersContainer.style.display = 'flex';
            let buttonsHTML = `<button class="btn btn-small ${!selectedTagFilter ? 'active' : ''}" data-tag="all">Todas as Tags</button>`;
            allTags.forEach(tag => {
                buttonsHTML += `<button class="btn btn-small ${selectedTagFilter === tag ? 'active' : ''}" data-tag="${tag}">${tag}</button>`;
            });
            tagFiltersContainer.innerHTML = buttonsHTML;
        }

        // --- Achievements Functions ---
        function checkAndUnlockAchievements() {
            const initialCount = unlockedAchievements.size;

            // FIRST_ENTRY
            if (emotionHistory.length >= 1) unlockedAchievements.add('FIRST_ENTRY');
            // WEEK_STREAK
            if (calculateStreak() >= 7) unlockedAchievements.add('WEEK_STREAK');
            // TEN_NOTES
            if (emotionHistory.filter(e => e.note && e.note.trim()).length >= 10) unlockedAchievements.add('TEN_NOTES');
            // FIVE_EMOTIONS
            if (new Set(emotionHistory.map(e => e.emotion)).size >= 5) unlockedAchievements.add('FIVE_EMOTIONS');
            // TEN_POSITIVE
            if (emotionHistory.filter(e => emotions[e.emotion]?.type === 'positive').length >= 10) unlockedAchievements.add('TEN_POSITIVE');
            // FIVE_TAGS
            const allTags = new Set();
            emotionHistory.forEach(e => e.tags?.forEach(tag => allTags.add(tag)));
            if (allTags.size >= 5) unlockedAchievements.add('FIVE_TAGS');
            // FIVE_IMAGES
            if (emotionHistory.filter(e => e.imageUrl).length >= 5) unlockedAchievements.add('FIVE_IMAGES');

            if (unlockedAchievements.size > initialCount) {
                saveUnlockedAchievements();
                // Find the newly unlocked achievement to show a toast
                const allAchievementKeys = Object.keys(achievements);
                const newlyUnlocked = allAchievementKeys.find(key => unlockedAchievements.has(key) && !JSON.parse(localStorage.getItem(UNLOCKED_ACHIEVEMENTS_KEY) || '[]').includes(key));
                if (newlyUnlocked) {
                    showAchievementToast(achievements[newlyUnlocked]);
                }
                renderAchievements();
            }
        }

        function renderAchievements() {
            achievementsList.innerHTML = '';
            for (const key in achievements) {
                const achievement = achievements[key];
                const isUnlocked = unlockedAchievements.has(key);

                const li = document.createElement('li');
                li.className = `achievement-item ${isUnlocked ? 'unlocked' : 'locked'}`;
                li.title = isUnlocked ? 'Desbloqueado!' : 'Bloqueado';

                li.innerHTML = `
                    <div class="achievement-icon">${achievement.icon}</div>
                    <div class="achievement-details">
                        <h4>${achievement.title}</h4>
                        <p>${achievement.description}</p>
                    </div>
                `;
                achievementsList.appendChild(li);
            }
        }

        function showAchievementToast(achievement) {
            const toast = document.createElement('div');
            toast.className = 'toast';
            toast.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 1.5rem;">🏆</span>
                    <div>
                        <h4 style="margin: 0; font-weight: 600;">Conquista Desbloqueada!</h4>
                        <p style="margin: 0; font-size: 0.9rem;">${achievement.title}</p>
                    </div>
                </div>
            `;
            toastContainer.appendChild(toast);

            setTimeout(() => {
                toast.classList.add('show');
            }, 100);

            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 400);
            }, 4000);
        }

        // --- Tag Analysis Chart ---
        function renderTagAnalysisSection() {
            const allTags = new Set();
            emotionHistory.forEach(entry => entry.tags?.forEach(tag => allTags.add(tag)));

            if (allTags.size === 0) {
                tagAnalysisContainer.innerHTML = '';
                return;
            }

            let optionsHTML = '<option value="">-- Selecione uma tag --</option>';
            allTags.forEach(tag => {
                optionsHTML += `<option value="${tag}">${tag}</option>`;
            });

            tagAnalysisContainer.innerHTML = `
                <hr style="margin: 25px 0; border-color: var(--border);">
                <h3>Análise por Tag</h3>
                <p>Selecione uma tag para ver a distribuição de emoções associada a ela.</p>
                <div class="form-group" style="margin-top: 15px;">
                    <select id="tagAnalysisSelect" class="form-control">${optionsHTML}</select>
                </div>
                <div id="tagChartContainer" style="display: none; position: relative; height: 300px; margin-top: 20px;">
                    <canvas id="tagAnalysisChart"></canvas>
                </div>
            `;
        }

        function renderTagAnalysisChart(tag) {
            const tagChartContainer = document.getElementById('tagChartContainer');

            if (tagAnalysisChart) {
                tagAnalysisChart.destroy();
            }

            if (!tag) {
                tagChartContainer.style.display = 'none';
                return;
            }

            const entriesWithTag = emotionHistory.filter(entry => entry.tags && entry.tags.includes(tag));
            
            if (entriesWithTag.length === 0) {
                tagChartContainer.style.display = 'none';
                return;
            }

            const emotionCount = {};
            entriesWithTag.forEach(entry => {
                emotionCount[entry.emotion] = (emotionCount[entry.emotion] || 0) + 1;
            });

            const labels = Object.keys(emotionCount);
            const data = Object.values(emotionCount);
            const backgroundColors = labels.map(emotion => getColorForEmotion(emotion));

            tagChartContainer.style.display = 'block';
            const ctx = document.getElementById('tagAnalysisChart').getContext('2d');

            tagAnalysisChart = new Chart(ctx, {
                type: 'pie',
                data: {
                    labels: labels,
                    datasets: [{
                        data: data,
                        backgroundColor: backgroundColors,
                        borderColor: 'var(--card-bg)',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'right', labels: { color: 'var(--text)' } },
                        title: { display: true, text: `Emoções para a Tag #${tag}`, color: 'var(--text)', font: { size: 16 } }
                    }
                }
            });
        }

        // --- Personal Goals Functions ---
        function renderPersonalGoals() {
            personalGoalsList.innerHTML = '';
            if (personalGoals.length === 0) {
                personalGoalsList.innerHTML = '<p class="history-list-empty" style="padding: 10px 0;">Adicione objetivos pessoais para acompanhar seu progresso!</p>';
                return;
            }

            personalGoals.forEach(goal => {
                const { current, target, progress } = calculatePersonalGoalProgress(goal);
                const isCompletedForToday = goal.completions.some(c => isToday(c));

                const li = document.createElement('li');
                li.className = 'goal-item personal-goal-item';
                if (current >= target) {
                    li.classList.add('completed');
                }

                li.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 15px; width: 100%;">
                        <div class="goal-info">
                            <span class="goal-icon">🎯</span>
                            <span>${goal.text}</span>
                        </div>
                        <button class="btn btn-secondary btn-small complete-personal-goal-btn" data-goal-id="${goal.id}" ${isCompletedForToday ? 'disabled' : ''}>
                            ${isCompletedForToday ? 'Feito ✓' : 'Feito Hoje'}
                        </button>
                    </div>
                    <div class="goal-progress">
                        <div class="goal-progress-bar-container">
                            <div class="goal-progress-bar" style="width: ${progress}%;"></div>
                        </div>
                        <span class="goal-progress-text">${current} / ${target}</span>
                    </div>
                `;
                personalGoalsList.appendChild(li);
            });
        }

        function renderPersonalGoalsManagementList() {
            personalGoalsManagementList.innerHTML = '';
            if (personalGoals.length === 0) {
                personalGoalsManagementList.innerHTML = '<p class="history-list-empty" style="padding: 10px 0;">Nenhum objetivo pessoal adicionado.</p>';
                return;
            }

            personalGoals.forEach(goal => {
                const li = document.createElement('li');
                li.className = 'emotions-manage-item';
                li.innerHTML = `
                    <span class="emotion-emoji">🎯</span>
                    <span class="emotion-name">${goal.text} (${goal.target}x por ${goal.frequency === 'week' ? 'semana' : 'dia'})</span>
                    <button class="delete-emotion-btn" data-goal-id="${goal.id}">&times;</button>
                `;
                personalGoalsManagementList.appendChild(li);
            });
        }

        function handleAddPersonalGoal(event) {
            event.preventDefault();
            const textInput = document.getElementById('personalGoalText');
            const targetInput = document.getElementById('personalGoalTarget');
            const frequencyInput = document.getElementById('personalGoalFrequency');

            const newGoal = {
                id: Date.now().toString(),
                text: textInput.value.trim(),
                target: parseInt(targetInput.value, 10),
                frequency: frequencyInput.value,
                completions: []
            };

            if (!newGoal.text || !newGoal.target) {
                alert('Por favor, preencha todos os campos.');
                return;
            }

            personalGoals.push(newGoal);
            savePersonalGoals();
            renderPersonalGoals();
            renderPersonalGoalsManagementList();
            addPersonalGoalForm.reset();
        }

        function handleDeletePersonalGoal(event) {
            if (!event.target.classList.contains('delete-emotion-btn')) return;
            const goalId = event.target.dataset.goalId;
            if (!goalId) return;

            if (confirm('Tem certeza que deseja excluir este objetivo?')) {
                personalGoals = personalGoals.filter(goal => goal.id !== goalId);
                savePersonalGoals();
                renderPersonalGoals();
                renderPersonalGoalsManagementList();
            }
        }

        function handleCompletePersonalGoal(event) {
            if (!event.target.classList.contains('complete-personal-goal-btn')) return;
            const goalId = event.target.dataset.goalId;
            const goal = personalGoals.find(g => g.id === goalId);
            if (!goal) return;

            goal.completions.push(new Date().toISOString());
            savePersonalGoals();
            renderPersonalGoals();
            renderPersonalGoalsChart();
        }

        function calculatePersonalGoalProgress(goal) {
            const now = new Date();
            let currentCompletions = 0;

            if (goal.frequency === 'week') {
                const startOfWeek = getStartOfWeek(now);
                currentCompletions = goal.completions.filter(c => new Date(c).getTime() >= startOfWeek).length;
            } else { // 'day'
                const startOfToday = new Date(now).setHours(0, 0, 0, 0);
                currentCompletions = goal.completions.filter(c => new Date(c).getTime() >= startOfToday).length;
            }

            const progress = (currentCompletions / goal.target) * 100;
            return { current: currentCompletions, target: goal.target, progress: progress };
        }

        function renderPersonalGoalsChart() {
            if (personalGoals.length === 0) {
                personalGoalsChartContainer.style.display = 'none';
                return;
            }
            personalGoalsChartContainer.style.display = 'block';

            if (personalGoalsChart) {
                personalGoalsChart.destroy();
            }

            const labels = personalGoals.map(g => g.text);
            const data = personalGoals.map(g => calculatePersonalGoalProgress(g).progress);
            
            const style = getComputedStyle(document.documentElement);
            const primaryColor = style.getPropertyValue('--primary').trim();
            const successColor = style.getPropertyValue('--success').trim();
            const textColor = style.getPropertyValue('--text').trim();

            const backgroundColors = data.map(progress => progress >= 100 ? successColor : primaryColor);

            const ctx = document.getElementById('personalGoalsChart').getContext('2d');
            personalGoalsChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Progresso (%)',
                        data: data,
                        backgroundColor: backgroundColors,
                        borderRadius: 6,
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    indexAxis: 'y', // Horizontal bar chart
                    scales: {
                        x: {
                            beginAtZero: true,
                            max: 100,
                            ticks: { 
                                color: textColor,
                                callback: function(value) { return value + '%' }
                            }
                        },
                        y: { ticks: { color: textColor } }
                    },
                    plugins: {
                        legend: { display: false },
                        title: { display: false }
                    }
                }
            });
        }

        // --- Helper Functions ---
        function getStartOfWeek(date) {
            const d = new Date(date);
            const day = d.getDay();
            const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday as start of week
            return new Date(d.setDate(diff)).setHours(0, 0, 0, 0);
        }

        function isToday(someDate) {
            const today = new Date();
            const d = new Date(someDate);
            return d.getDate() === today.getDate() &&
                d.getMonth() === today.getMonth() &&
                d.getFullYear() === today.getFullYear();
        }

        // --- Image Handling Helper Functions ---
        function handleImagePreview(event, previewEl, containerEl) {
            const file