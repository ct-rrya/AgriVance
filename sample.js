// contructor for ThingSpeak Integration
        class PlantMonitor {
            constructor() {
                // test channel
                this.channelID = "3079485"; //replace with you actual channel ID
                this.readAPIKey = "XZMO0YUS61F8FJT1"; // replace with your actual read API kjey
                this.writeAPIKey = "HLMSUYWICXI130KP"; //repkace with actual write key
            }

            // no need to chang everything since keys are hardcoded as global variables
            async sendParameters(temp, humidity, soilMoisture) {
                const url = `https://api.thingspeak.com/update?api_key=${this.writeAPIKey}&field1=${temp}&field2=${humidity}&field3=${soilMoisture}`;

                try {
                    const response = await fetch(url);
                    const result = await response.text();

                    if (result !== "0") {
                        document.getElementById("statusText").innerText =
                            `✅ Parameters sent! (Entry ID: ${result})`;
                        
                        const submitBtn = document.getElementById('submitBtn');
                        submitBtn.style.opacity = '1';
                        submitBtn.style.transform = 'scale(1)';
                        submitBtn.innerHTML = '<span class="material-symbols-outlined" style="margin-right: 0.5rem; font-size: 1.2rem;">check_circle</span>Success!';
                        
                        setTimeout(() => {
                            submitBtn.innerHTML = '<span class="material-symbols-outlined" style="margin-right: 0.5rem; font-size: 1.2rem;">send</span>Send to ThingSpeak';
                            document.getElementById("statusText").innerText = 'Standby - Ready for commands';
                        }, 3000);
                    } else {
                        document.getElementById("statusText").innerText =
                            "Failed to send parameters.";
                        this.resetButton();
                    }
                } catch (error) {
                    document.getElementById("statusText").innerText =
                        "Error connecting to ThingSpeak.";
                    console.error("Error:", error);
                    this.resetButton();
                }
            }

            resetButton() {
                const submitBtn = document.getElementById('submitBtn');
                setTimeout(() => {
                    submitBtn.style.opacity = '1';
                    submitBtn.style.transform = 'scale(1)';
                    submitBtn.innerHTML = '<span class="material-symbols-outlined" style="margin-right: 0.5rem; font-size: 1.2rem;">send</span>Send to ThingSpeak';
                }, 2000);
            }
        }
        const plantApp = new PlantMonitor();

        // these are just sample values
        // you can replace this howver you like, dont forget to rpelace sa sample.html 
        const plantParameters = {
            tomato:    { temp: 24, humidity: 65, soil: 55 },
            lettuce:   { temp: 18, humidity: 70, soil: 60 },
            cucumber:  { temp: 22, humidity: 75, soil: 65 },
            basil:     { temp: 26, humidity: 60, soil: 50 },
            pepper:    { temp: 25, humidity: 65, soil: 55 }
        };

        document.addEventListener('DOMContentLoaded', function() {
            const introContainer = document.getElementById('introContainer');
            const mainContent = document.getElementById('mainContent');

            setTimeout(() => {
                introContainer.style.opacity = '0';
                introContainer.style.transform = 'scale(1.1)';
                introContainer.style.transition = 'all 1s ease-out';
                
                setTimeout(() => {
                    introContainer.style.display = 'none';
                    document.body.style.overflow = 'auto';
                    mainContent.classList.add('show');
                }, 1000);
            }, 6500);

            document.getElementById('plantForm').addEventListener('submit', function(e) {
                e.preventDefault();
                
                const selectedPlant = document.getElementById('plantSelect').value;
                
                if (selectedPlant && plantParameters[selectedPlant]) {
                    const { temp, humidity, soil } = plantParameters[selectedPlant];
                    const submitBtn = document.getElementById('submitBtn');
                    
                    submitBtn.style.opacity = '0.7';
                    submitBtn.style.transform = 'scale(0.98)';
                    submitBtn.innerHTML = '<span class="material-symbols-outlined" style="margin-right: 0.5rem; font-size: 1.2rem;">hourglass_empty</span>Sending...';

                    document.getElementById("statusText").innerText =
                        `Sending ${selectedPlant} parameters... 🌱`;

                    plantApp.sendParameters(temp, humidity, soil);
                }
            });
        });