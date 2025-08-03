package net.petersz.tutorial04.blog.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import net.petersz.tutorial04.blog.model.Post;
import net.petersz.tutorial04.blog.service.BlogService;

@RestController
@RequestMapping("/api")
public class BlogController {
    
    @Autowired
    BlogService service;


    /*
    ============================================================================================================================
                                                        GET requests
    ============================================================================================================================
    */

    @GetMapping("/blog")
    public List<Post> getPosts(){
        return service.getPosts();
    }

    @GetMapping("/blog/{id}")
    public Post getPostById(@PathVariable Integer id){
        return service.getPostById(id);
    }

    /*
    ============================================================================================================================
                                                        POST requests
    ============================================================================================================================
    */

    @PostMapping("/blog")
    public void addPost(@RequestBody Post post){
        service.addPost(post);
    }


    /*
    ============================================================================================================================
                                                        PUT requests
    ============================================================================================================================
    */

    @PutMapping("/blog")
    public void updatePost(@RequestBody Post post){
        service.updatePost(post);
    }

    
    /*
    ============================================================================================================================
                                                        DELETE requests
    ============================================================================================================================
    */

    @DeleteMapping("/blog/{id}")
    public void deletePost(@PathVariable Integer id){
        service.deletePost(id);
    }

}
