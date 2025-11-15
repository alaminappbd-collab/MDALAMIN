import json
import random

# ===================================================================
# == WARNING: THIS FILE IS NOT USED BY THE LIVE WEBSITE            ==
# ==                                                               ==
# == Python (.py) is a server-side language.                       ==
# == The browser can only run JavaScript (.js).                    ==
# == This file is only for local data generation or as a           ==
# == reference for a future backend server (e.g., using Flask).    ==
# ===================================================================

DATA_FILE = 'data.json'

def load_json_data(filename=DATA_FILE):
    """
    JSON loading function (Python equivalent of fetch() in JS)
    """
    try:
        with open(filename, 'r', encoding='utf-8') as f:
            data = json.load(f)
            print(f"Successfully loaded data from {filename}")
            return data
    except FileNotFoundError:
        print(f"Error: {filename} not found.")
        return None
    except json.JSONDecodeError:
        print(f"Error: Could not decode JSON from {filename}.")
        return None

def write_json_data(data, filename=DATA_FILE):
    """
    JSON writing function
    """
    try:
        with open(filename, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
            print(f"Successfully wrote data to {filename}")
    except IOError as e:
        print(f"Error writing to {filename}: {e}")

def generate_dummy_review():
    """
    Dummy backend data generator: Creates a new review
    """
    users = ["NewGamer_101", "Player_XYZ", "Buyer_77"]
    comments = ["Great service!", "Fast and secure.", "Highly recommend."]
    
    return {
        "user": random.choice(users),
        "rating": random.randint(4, 5),
        "comment": random.choice(comments)
    }

def add_new_review(filename=DATA_FILE):
    """
    Review builder: Loads data, adds a new review, and saves
    """
    data = load_json_data(filename)
    if data and 'freeFire' in data and 'reviews' in data['freeFire']:
        new_review = generate_dummy_review()
        data['freeFire']['reviews'].append(new_review)
        print(f"Added new review from {new_review['user']}")
        write_json_data(data, filename)
    else:
        print("Could not add review. Data structure incorrect.")

def format_data(data):
    """
    Data formatter example: Prints formatted personal info
    """
    if data and 'personalInfo' in data:
        info = data['personalInfo']
        print("--- Formatted Personal Info ---")
        print(f"Name:    {info.get('name')}")
        print(f"Age:     {info.get('age')}")
        print(f"Country: {info.get('country')}")
        print(f"Status:  {info.get('occupation')}")
        print("-------------------------------")
    else:
        print("No personal info to format.")

def calculate_average_rating(data):
    """
    Star rating calculator: Calculates average review rating
    """
    if data and 'freeFire' in data and 'reviews' in data['freeFire']:
        reviews = data['freeFire']['reviews']
        if not reviews:
            return 0
        
        total_rating = sum(review['rating'] for review in reviews)
        average = total_rating / len(reviews)
        return round(average, 2)
    return 0

# --- Example of how to run this file locally ---
if __name__ == "__main__":
    # This block only runs when you execute 'python utils.py'
    
    print("--- Running Python Utility Script ---")
    
    # 1. Load data
    my_data = load_json_data()
    
    # 2. Format and display data
    if my_data:
        format_data(my_data)
        
        # 3. Calculate and print average rating
        avg_rating = calculate_average_rating(my_data)
        print(f"Average Free Fire Review Rating: {avg_rating} / 5.0")
    
    # 4. Add a new dummy review and save the file
    # Uncomment the line below to test writing to your data.json
    # add_new_review()
    
    print("--- Python Script Finished ---")