import os
import requests
import json

# Load JSON data from file
json_file = "menu.json"
with open(json_file, "r") as file:
    data = json.load(file)

# Directory to save images
save_dir = "downloaded_images"
os.makedirs(save_dir, exist_ok=True)

# Track successful and unsuccessful downloads
successful_count = 0
unsuccessful_count = 0
unsuccessful_urls = []

def download_images(data):
    global successful_count, unsuccessful_count
    downloaded_images = set()
    
    for item in data:
        image_url = item.get("image")
        if image_url and image_url not in downloaded_images:
            image_name = os.path.join(save_dir, image_url.split("/")[-1])
            try:
                response = requests.get(image_url, stream=True)
                response.raise_for_status()
                with open(image_name, "wb") as file:
                    for chunk in response.iter_content(1024):
                        file.write(chunk)
                print(f"Downloaded: {image_name}")
                downloaded_images.add(image_url)
                successful_count += 1
            except requests.exceptions.RequestException as e:
                print(f"Failed to download {image_url}: {e}")
                unsuccessful_count += 1
                unsuccessful_urls.append(image_url)

# Run the function
download_images(data)

# Print summary
print(f"Successful downloads: {successful_count}")
print(f"Unsuccessful downloads: {unsuccessful_count}")
if unsuccessful_urls:
    print("Unsuccessful URLs:")
    for url in unsuccessful_urls:
        print(url)
