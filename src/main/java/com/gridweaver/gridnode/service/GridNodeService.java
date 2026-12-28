package com.gridweaver.gridnode.service;

import org.springframework.stereotype.Service;

import com.gridweaver.gridnode.repository.GridNodeRepository;
import com.gridweaver.gridnode.model.GridNode;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

@Service
public class GridNodeService {

    private final GridNodeRepository gridNodeRepository;

    public GridNodeService(GridNodeRepository gridNodeRepository) {
        this.gridNodeRepository = gridNodeRepository;
    }

    public GridNode createNode(GridNode node) {
        return gridNodeRepository.save(node);
    }
    public List<GridNode> getAllNodes() {
        return gridNodeRepository.findAll();
    }
    public GridNode getNodeById(Long id) {
        return gridNodeRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Grid node not found with ID: " + id
                ));
    }
    public GridNode updateNode(Long id, GridNode updatedNode) {

        GridNode existingNode = getNodeById(id);

        existingNode.setNodeName(updatedNode.getNodeName());
        existingNode.setLocation(updatedNode.getLocation());
        existingNode.setNodeType(updatedNode.getNodeType());
        existingNode.setPowerOutput(updatedNode.getPowerOutput());
        existingNode.setBatteryLevel(updatedNode.getBatteryLevel());
        existingNode.setStatus(updatedNode.getStatus());

        return gridNodeRepository.save(existingNode);
    }
    public void deleteNode(Long id) {
        GridNode existingNode = getNodeById(id);
        gridNodeRepository.delete(existingNode);
    }
    
    public List<GridNode> searchNodes(String keyword) {
        return gridNodeRepository.searchNodes(keyword);
    }

    public List<GridNode> getNodesByStatus(String status) {
        return gridNodeRepository.findByStatusIgnoreCase(status);
    }

    public Page<GridNode> getNodesWithPagination(Pageable pageable) {
        return gridNodeRepository.findAll(pageable);
    }
}
