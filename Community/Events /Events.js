
        // Min Heap Priority Queue Implementation
        class MinHeap {
            constructor() {
                this.heap = [];
            }

            getParentIndex(i) {
                return Math.floor((i - 1) / 2);
            }

            getLeftChildIndex(i) {
                return 2 * i + 1;
            }

            getRightChildIndex(i) {
                return 2 * i + 2;
            }

            swap(i, j) {
                [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
            }

            insert(event) {
                this.heap.push(event);
                this.heapifyUp(this.heap.length - 1);
            }

            heapifyUp(index) {
                let currentIndex = index;
                while (currentIndex > 0) {
                    let parentIndex = this.getParentIndex(currentIndex);
                    
                    // Compare by datetime first, then by priority
                    if (this.compare(this.heap[currentIndex], this.heap[parentIndex]) < 0) {
                        this.swap(currentIndex, parentIndex);
                        currentIndex = parentIndex;
                    } else {
                        break;
                    }
                }
            }

            extractMin() {
                if (this.heap.length === 0) return null;
                if (this.heap.length === 1) return this.heap.pop();

                const min = this.heap[0];
                this.heap[0] = this.heap.pop();
                this.heapifyDown(0);
                return min;
            }

            heapifyDown(index) {
                let currentIndex = index;
                while (this.getLeftChildIndex(currentIndex) < this.heap.length) {
                    let smallestIndex = currentIndex;
                    let leftIndex = this.getLeftChildIndex(currentIndex);
                    let rightIndex = this.getRightChildIndex(currentIndex);

                    if (leftIndex < this.heap.length && 
                        this.compare(this.heap[leftIndex], this.heap[smallestIndex]) < 0) {
                        smallestIndex = leftIndex;
                    }

                    if (rightIndex < this.heap.length && 
                        this.compare(this.heap[rightIndex], this.heap[smallestIndex]) < 0) {
                        smallestIndex = rightIndex;
                    }

                    if (smallestIndex !== currentIndex) {
                        this.swap(currentIndex, smallestIndex);
                        currentIndex = smallestIndex;
                    } else {
                        break;
                    }
                }
            }

            compare(event1, event2) {
                // First compare by priority (high=0, medium=1, low=2)
                const priorityMap = { high: 0, medium: 1, low: 2 };
                const priority1 = priorityMap[event1.priority];
                const priority2 = priorityMap[event2.priority];
                
                if (priority1 !== priority2) {
                    return priority1 - priority2;
                }
                
                // If same priority, compare by datetime (earlier events first)
                const time1 = new Date(event1.datetime).getTime();
                const time2 = new Date(event2.datetime).getTime();
                return time1 - time2;
            }

            getSortedEvents() {
                // Return sorted array without modifying the heap
                return [...this.heap].sort((a, b) => this.compare(a, b));
            }

            getSize() {
                return this.heap.length;
            }

            clear() {
                this.heap = [];
            }
        }

        // Global variables
        let eventHeap = new MinHeap();
        let currentMonth = new Date().getMonth();
        let currentYear = new Date().getFullYear();
        const eventIcons = ['🎤', '💻', '🚀', '🤝', '🎉', '📚', '🎨', '⚡', '🌟', '🎯'];

        // Initialize with some sample events
        function initializeSampleEvents() {
            const sampleEvents = [
                {
                    id: Date.now() + 1,
                    title: 'Community Town Hall',
                    description: 'Join us for our monthly town hall where we discuss updates, answer questions, and share exciting news about the platform.',
                    datetime: '2025-10-15T14:00',
                    priority: 'high',
                    icon: '🎤'
                },
                {
                    id: Date.now() + 2,
                    title: 'Advanced Features Workshop',
                    description: 'Learn advanced techniques and hidden features to take your community building to the next level with expert guidance.',
                    datetime: '2025-10-22T10:00',
                    priority: 'medium',
                    icon: '💻'
                },
                {
                    id: Date.now() + 3,
                    title: 'New Feature Showcase',
                    description: 'Be the first to see our latest features in action and learn how they can transform your community experience.',
                    datetime: '2025-10-29T15:00',
                    priority: 'medium',
                    icon: '🚀'
                },
                {
                    id: Date.now() + 4,
                    title: 'Community Networking Hour',
                    description: 'Connect with fellow community builders, share experiences, and build lasting relationships in this casual networking session.',
                    datetime: '2025-11-05T13:00',
                    priority: 'low',
                    icon: '🤝'
                }
            ];

            sampleEvents.forEach(event => {
                eventHeap.insert(event);
            });

            saveEventsToStorage();
        }

        // Load events from localStorage
        function loadEventsFromStorage() {
            const stored = localStorage.getItem('communityEvents');
            if (stored) {
                const events = JSON.parse(stored);
                eventHeap.clear();
                events.forEach(event => eventHeap.insert(event));
            } else {
                initializeSampleEvents();
            }
        }

        // Save events to localStorage
        function saveEventsToStorage() {
            localStorage.setItem('communityEvents', JSON.stringify(eventHeap.heap));
        }

        // Delete event
        function deleteEvent(eventId) {
            if (confirm('Are you sure you want to delete this event?')) {
                console.log('Deleting event with ID:', eventId);
                
                // Remove event from heap
                eventHeap.heap = eventHeap.heap.filter(event => event.id !== eventId);
                
                // Rebuild heap structure
                const tempEvents = [...eventHeap.heap];
                eventHeap.clear();
                tempEvents.forEach(event => eventHeap.insert(event));
                
                saveEventsToStorage();
                renderEvents();
                renderCalendar();
                renderUpcomingEvents();
                
                console.log('Event deleted successfully!');
            }
        }

        // Modal functions
        function openModal() {
            document.getElementById('eventModal').classList.add('active');
            // Set default date to today
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('eventDate').value = today;
        }

        function closeModal() {
            document.getElementById('eventModal').classList.remove('active');
            document.getElementById('eventForm').reset();
        }

        // Create new event
        function createEvent(e) {
            e.preventDefault();
            
            const title = document.getElementById('eventTitle').value;
            const description = document.getElementById('eventDescription').value;
            const date = document.getElementById('eventDate').value;
            const time = document.getElementById('eventTime').value;
            const priority = document.getElementById('eventPriority').value;
            const icon = document.getElementById('eventIcon').value || eventIcons[Math.floor(Math.random() * eventIcons.length)];
            
            console.log('Creating event:', { title, description, date, time, priority, icon });
            
            const event = {
                id: Date.now(),
                title,
                description,
                datetime: `${date}T${time}`,
                priority,
                icon
            };
            
            console.log('Event object:', event);
            eventHeap.insert(event);
            console.log('Heap size after insert:', eventHeap.getSize());
            saveEventsToStorage();
            
            closeModal();
            renderEvents();
            renderCalendar();
            renderUpcomingEvents();
            
            console.log('Event created successfully!');
        }

        // Format date for display
        function formatEventDate(datetime) {
            const date = new Date(datetime);
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            const month = months[date.getMonth()];
            const day = date.getDate();
            const hours = date.getHours();
            const minutes = date.getMinutes();
            const ampm = hours >= 12 ? 'PM' : 'AM';
            const displayHours = hours % 12 || 12;
            const displayMinutes = minutes.toString().padStart(2, '0');
            
            return `${month} ${day}, ${date.getFullYear()} • ${displayHours}:${displayMinutes} ${ampm}`;
        }

        function formatShortDate(datetime) {
            const date = new Date(datetime);
            const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
            const month = months[date.getMonth()];
            const day = date.getDate();
            const hours = date.getHours();
            const minutes = date.getMinutes();
            const ampm = hours >= 12 ? 'PM' : 'AM';
            const displayHours = hours % 12 || 12;
            const displayMinutes = minutes.toString().padStart(2, '0');
            
            return `${month} ${day} • ${displayHours}:${displayMinutes} ${ampm}`;
        }

        // Render all events
        function renderEvents() {
            const eventsGrid = document.getElementById('eventsGrid');
            const sortedEvents = eventHeap.getSortedEvents();
            
            console.log('Rendering events. Total events:', sortedEvents.length);
            console.log('Events:', sortedEvents);
            
            if (sortedEvents.length === 0) {
                eventsGrid.innerHTML = '<div class="no-events">No events yet. Create your first event!</div>';
                return;
            }
            
            eventsGrid.innerHTML = sortedEvents.map((event, index) => {
                const gradients = [
                    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                    'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
                ];
                const gradient = gradients[index % gradients.length];
                
                return `
                    <div class="event-card">
                        <button class="delete-btn" onclick="deleteEvent(${event.id})" title="Delete event">×</button>
                        <div class="event-image" style="background: ${gradient}">
                            ${event.icon}
                        </div>
                        <div class="event-content">
                            <div class="event-date">
                                ${formatEventDate(event.datetime)}
                                <span class="event-priority priority-${event.priority}">${event.priority.toUpperCase()}</span>
                            </div>
                            <div class="event-title">${event.title}</div>
                            <div class="event-description">${event.description}</div>
                        </div>
                    </div>
                `;
            }).join('');
        }

        // Render upcoming events (using min heap priority)
        function renderUpcomingEvents() {
            const upcomingList = document.getElementById('upcomingEventsList');
            const now = new Date();
            const sortedEvents = eventHeap.getSortedEvents();
            const upcomingEvents = sortedEvents.filter(event => new Date(event.datetime) >= now).slice(0, 5);
            
            if (upcomingEvents.length === 0) {
                upcomingList.innerHTML = '<div class="no-events">No upcoming events</div>';
                return;
            }
            
            upcomingList.innerHTML = upcomingEvents.map(event => `
                <div class="upcoming-event">
                    <div class="upcoming-event-date">
                        ${formatShortDate(event.datetime)}
                        <span class="event-priority priority-${event.priority}">${event.priority[0].toUpperCase()}</span>
                    </div>
                    <div class="upcoming-event-title">${event.icon} ${event.title}</div>
                </div>
            `).join('');
        }

        // Calendar functions
        function renderCalendar() {
            const calendarDates = document.getElementById('calendarDates');
            const calendarTitle = document.getElementById('calendarTitle');
            
            const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                          'July', 'August', 'September', 'October', 'November', 'December'];
            
            calendarTitle.textContent = `${months[currentMonth]} ${currentYear}`;
            
            const firstDay = new Date(currentYear, currentMonth, 1).getDay();
            const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
            const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();
            
            const today = new Date();
            const isCurrentMonth = today.getMonth() === currentMonth && today.getFullYear() === currentYear;
            const todayDate = today.getDate();
            
            // Get events for this month
            const eventDates = new Set();
            eventHeap.heap.forEach(event => {
                const eventDate = new Date(event.datetime);
                if (eventDate.getMonth() === currentMonth && eventDate.getFullYear() === currentYear) {
                    eventDates.add(eventDate.getDate());
                }
            });
            
            let html = '';
            
            // Previous month dates
            for (let i = firstDay - 1; i >= 0; i--) {
                html += `<div class="calendar-date other-month">${daysInPrevMonth - i}</div>`;
            }
            
            // Current month dates
            for (let day = 1; day <= daysInMonth; day++) {
                let classes = 'calendar-date';
                if (isCurrentMonth && day === todayDate) {
                    classes += ' today';
                }
                if (eventDates.has(day)) {
                    classes += ' has-event';
                }
                html += `<div class="${classes}">${day}</div>`;
            }
            
            // Next month dates
            const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;
            const remainingCells = totalCells - (firstDay + daysInMonth);
            for (let day = 1; day <= remainingCells; day++) {
                html += `<div class="calendar-date other-month">${day}</div>`;
            }
            
            calendarDates.innerHTML = html;
        }

        function changeMonth(delta) {
            currentMonth += delta;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            } else if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            renderCalendar();
        }

        // Initialize on page load
        document.addEventListener('DOMContentLoaded', function() {
            loadEventsFromStorage();
            renderEvents();
            renderCalendar();
            renderUpcomingEvents();
            
            // Attach form submit handler
            document.getElementById('eventForm').addEventListener('submit', createEvent);
        });

        // Close modal when clicking outside
        document.getElementById('eventModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
