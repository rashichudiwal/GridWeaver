package com.gridweaver.gridnode.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import com.gridweaver.gridnode.model.GridNode;
import com.gridweaver.gridnode.service.GridNodeService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.RequestParam;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/grid-nodes")

public class GridNodeController {

    private final GridNodeService gridNodeService;

    public GridNodeController(GridNodeService gridNodeService) {
        this.gridNodeService = gridNodeService;
    }
    
    @PostMapping
    public ResponseEntity<GridNode> createNode(@RequestBody GridNode node) {
        GridNode savedNode = gridNodeService.createNode(node);
        return ResponseEntity.ok(savedNode);
    }
    
    @GetMapping
    public ResponseEntity<?> getAllNodes() {
        return ResponseEntity.ok(gridNodeService.getAllNodes());
    }

    @GetMapping("/{id}")
    public ResponseEntity<GridNode> getNodeById(@PathVariable Long id) {
        return ResponseEntity.ok(gridNodeService.getNodeById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<GridNode> updateNode(
            @PathVariable Long id,
            @RequestBody GridNode node) {
        return ResponseEntity.ok(gridNodeService.updateNode(id, node));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNode(@PathVariable Long id) {
        gridNodeService.deleteNode(id);
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/search")
    public ResponseEntity<?> searchNodes(@RequestParam String keyword) {
        return ResponseEntity.ok(gridNodeService.searchNodes(keyword));
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<?> getNodesByStatus(@PathVariable String status) {
        return ResponseEntity.ok(gridNodeService.getNodesByStatus(status));
    }

    @GetMapping("/page")
    public ResponseEntity<Page<GridNode>> getNodesWithPagination(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(gridNodeService.getNodesWithPagination(pageable));
    }
}