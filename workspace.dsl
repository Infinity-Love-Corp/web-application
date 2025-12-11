workspace {
    model {
        !identifiers hierarchical

        properties {
            "structurizr.groupSeparator" "/"
        }

        softwareSystem = softwareSystem "Web Application" {
            webapp = container "Web Application" {
                frontend = component "Frontend" {
                    description "Next.js React application"
                    tags "Frontend"
                }
                apiClient = component "API Client" {
                    description "Apollo GraphQL client"
                    tags "API"
                }
                uiComponents = component "UI Components" {
                    description "Reusable UI components"
                    tags "Components"
                }
                
                frontend -> apiClient "Uses"
                frontend -> uiComponents "Renders"
            }
        }
    }

    views {
        component softwareSystem.webapp "Components" {
            include *
            autoLayout
        }
        
        styles {
            element "Frontend" {
                color white
                background "#1976d2"
            }
            element "API" {
                color white
                background "#34abeb"
            }
            element "Components" {
                color white
                background "#00acc1"
            }
        }
    }
}
