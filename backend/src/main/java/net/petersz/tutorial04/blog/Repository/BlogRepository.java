package net.petersz.tutorial04.blog.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import net.petersz.tutorial04.blog.model.Post;


// Integer means that the type of primary key is Integer
@Repository
public interface BlogRepository extends JpaRepository<Post, Integer> {
    
}
