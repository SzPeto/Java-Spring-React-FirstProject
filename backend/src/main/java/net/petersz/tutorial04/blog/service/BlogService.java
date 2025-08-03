package net.petersz.tutorial04.blog.service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.NoSuchElementException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import net.petersz.tutorial04.blog.Repository.BlogRepository;
import net.petersz.tutorial04.blog.model.Post;

@Service
public class BlogService {

    @Autowired
    private BlogRepository repository;
    private String now;

    public List<Post> getPosts(){
        return repository.findAll();
    }

    // TODO - catch the exception
    public Post getPostById(int id){
        return repository.findById(id).orElseThrow(() -> new NoSuchElementException("\n\nThere is no post with ID : " + id + "\n\n"));
    }

    public void addPost(Post post){
        now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
        repository.save(new Post(post.getTitle(), post.getContent(), now));
    }

    public void updatePost(Post post){
        repository.save(post); // It will check if there is an instance, if yes, it overwrites
    }

    public void deletePost(int id){
        repository.deleteById(id);
    }

}
