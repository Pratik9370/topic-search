
# Topic Search Component
This project is a simple React component that displays a list of topics and allows filtering using a search box.  



# Features

- Search topics by name (case-insensitive)
- Displays topic name and category
- Shows “No topics found” when search has zero matches
- Fully responsive



# Project Structure

src/  
│- components/
            |- TopicSearch.jsx  
            |- TopicSearch.css
│- App.jsx  
│- main.jsx  
│- index.css  



# Work flow

- When the component loads, all topics are shown because the search input is empty.
- The user types in the search box.
- The filteredTopics function checks if each topic’s name includes the entered text (case-insensitive).
- If matches exist → they are displayed.
- If no matches → the message “No topics found” is shown.



# GitHub repository link
- https://github.com/Pratik9370/topic-search.git



# Explaination Video
- https://drive.google.com/file/d/1k5IRxjpYjzHB_3UHRyQt7T8sgEnZ2Dkz/view?usp=sharing