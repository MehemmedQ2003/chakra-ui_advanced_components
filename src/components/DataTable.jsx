"use client";

import React, { useState, useMemo } from "react";
import {
    Input,
    Box,
    ButtonGroup,
    IconButton,
    Table,
    Flex,
    Pagination,
} from "@chakra-ui/react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

const columns = [
    { header: "Product", accessor: "name", isNumeric: false },
    { header: "Category", accessor: "category", isNumeric: false },
    { header: "Price", accessor: "price", isNumeric: true },
];

const items = [
    { id: 1, name: "Apple iPhone 14", category: "Telefon", price: 999 },
    { id: 2, name: "Samsung Galaxy S23", category: "Telefon", price: 899 },
    { id: 3, name: "MacBook Pro", category: "Noutbuk", price: 1999 },
    { id: 4, name: "Dell XPS 13", category: "Noutbuk", price: 1499 },
    { id: 5, name: "Sony WH-1000XM5", category: "Qulaqlıq", price: 399 },
    { id: 6, name: "Bose QC45", category: "Qulaqlıq", price: 349 },
    { id: 7, name: "Apple Watch", category: "Smart Saat", price: 499 },
    { id: 8, name: "Fitbit Charge 5", category: "Smart Saat", price: 299 },
    { id: 9, name: "Google Pixel 7", category: "Telefon", price: 799 },
    { id: 10, name: "OnePlus 10", category: "Telefon", price: 699 },
    { id: 11, name: "Sony WH-1000XM5", category: "Qulaqlıq", price: 399 },
    { id: 12, name: "Bose QC45", category: "Qulaqlıq", price: 349 },
    { id: 13, name: "Apple Watch", category: "Smart Saat", price: 499 },
    { id: 14, name: "Fitbit Charge 5", category: "Smart Saat", price: 299 },
    { id: 15, name: "Google Pixel 7", category: "Telefon", price: 799 },
    { id: 16, name: "OnePlus 10", category: "Telefon", price: 699 },
    { id: 17, name: "Sony WH-1000XM5", category: "Qulaqlıq", price: 399 },
    { id: 18, name: "Bose QC45", category: "Qulaqlıq", price: 349 },
    { id: 19, name: "Apple Watch", category: "Smart Saat", price: 499 },
    { id: 20, name: "Fitbit Charge 5", category: "Smart Saat", price: 299 },
];

const ProductTable = () => {
    const [filter, setFilter] = useState("");
    const [sortColumn, setSortColumn] = useState(null);
    const [sortDirection, setSortDirection] = useState("asc");
    const [page, setPage] = useState(1);
    const pageSize = 5;

    const filteredData = useMemo(() => {
        let filtered = items.filter((item) =>
            columns.some((col) =>
                item[col.accessor]
                    .toString()
                    .toLowerCase()
                    .includes(filter.toLowerCase())
            )
        );

        if (sortColumn) {
            filtered.sort((a, b) => {
                if (a[sortColumn] < b[sortColumn])
                    return sortDirection === "asc" ? -1 : 1;
                if (a[sortColumn] > b[sortColumn])
                    return sortDirection === "asc" ? 1 : -1;
                return 0;
            });
        }

        return filtered;
    }, [filter, sortColumn, sortDirection]);

    const paginatedData = useMemo(() => {
        const start = (page - 1) * pageSize;
        return filteredData.slice(start, start + pageSize);
    }, [filteredData, page]);

    const handleSort = (col) => {
        if (sortColumn === col) {
            setSortDirection(sortDirection === "asc" ? "desc" : "asc");
        } else {
            setSortColumn(col);
            setSortDirection("asc");
        }
    };

    return (
        <Box>
            <Input
                mb={4}
                placeholder="Filter products..."
                value={filter}
                onChange={(e) => {
                    setFilter(e.target.value);
                    setPage(1);
                }}
            />

            <Table.Root
                size="sm"
                variant="striped"
                colorScheme="teal"
                tableLayout="fixed" // Bərabər sütun ölçüləri
            >
                <Table.Header>
                    <Table.Row>
                        {columns.map(({ header, accessor, isNumeric }) => (
                            <Table.ColumnHeader
                                key={accessor}
                                textAlign={isNumeric ? "right" : "left"}
                                cursor="pointer"
                                userSelect="none"
                                onClick={() => handleSort(accessor)}
                                width="33%" // Sütun enini bərabərləşdiririk
                            >
                                {header}
                                {sortColumn === accessor
                                    ? sortDirection === "asc"
                                        ? " 🔼"
                                        : " 🔽"
                                    : ""}
                            </Table.ColumnHeader>
                        ))}
                    </Table.Row>
                </Table.Header>

                <Table.Body>
                    {paginatedData.map((item) => (
                        <Table.Row key={item.id}>
                            <Table.Cell width="33%">{item.name}</Table.Cell>
                            <Table.Cell width="33%">{item.category}</Table.Cell>
                            <Table.Cell width="33%" textAlign="right">
                                {item.price}
                            </Table.Cell>
                        </Table.Row>
                    ))}
                </Table.Body>
            </Table.Root>

            <Flex justify="center" mt={4}>
                <Pagination.Root
                    count={filteredData.length}
                    pageSize={pageSize}
                    page={page}
                    onPageChange={(details) => setPage(details.page)}
                >
                    <ButtonGroup variant="outline" size="sm">
                        <Pagination.PrevTrigger asChild>
                            <IconButton>
                                <LuChevronLeft />
                            </IconButton>
                        </Pagination.PrevTrigger>

                        <Pagination.Items
                            render={(p) => (
                                <IconButton
                                    key={p.value}
                                    variant={{ base: "outline", _selected: "solid" }}
                                    colorScheme={p.isSelected ? "teal" : "gray"}
                                    onClick={p.onClick}
                                >
                                    {p.value}
                                </IconButton>
                            )}
                        />

                        <Pagination.NextTrigger asChild>
                            <IconButton>
                                <LuChevronRight />
                            </IconButton>
                        </Pagination.NextTrigger>
                    </ButtonGroup>
                </Pagination.Root>
            </Flex>
        </Box>
    );
};

export default ProductTable;
