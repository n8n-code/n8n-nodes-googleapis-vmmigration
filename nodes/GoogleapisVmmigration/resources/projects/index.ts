import type { INodeProperties } from 'n8n-workflow';

export const projectsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					]
				}
			},
			"options": [
				{
					"name": "Vmmigration Projects Locations Sources Datacenter Connectors Upgrade Appliance",
					"value": "Vmmigration Projects Locations Sources Datacenter Connectors Upgrade Appliance",
					"action": "Vmmigration Projects Locations Sources Datacenter Connectors Upgrade Appliance",
					"description": "Upgrades the appliance relate to this DatacenterConnector to the in-place updateable version.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1alpha1/{{$parameter[\"datacenterConnector\"]}}:upgradeAppliance"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Groups Add Group Migration",
					"value": "Vmmigration Projects Locations Groups Add Group Migration",
					"action": "Vmmigration Projects Locations Groups Add Group Migration",
					"description": "Adds a MigratingVm to a Group.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1alpha1/{{$parameter[\"group\"]}}:addGroupMigration"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Groups Remove Group Migration",
					"value": "Vmmigration Projects Locations Groups Remove Group Migration",
					"action": "Vmmigration Projects Locations Groups Remove Group Migration",
					"description": "Removes a MigratingVm from a Group.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1alpha1/{{$parameter[\"group\"]}}:removeGroupMigration"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources Migrating Vms Finalize Migration",
					"value": "Vmmigration Projects Locations Sources Migrating Vms Finalize Migration",
					"action": "Vmmigration Projects Locations Sources Migrating Vms Finalize Migration",
					"description": "Marks a migration as completed, deleting migration resources that are no longer being used. Only applicable after cutover is done.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1alpha1/{{$parameter[\"migratingVm\"]}}:finalizeMigration"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources Migrating Vms Pause Migration",
					"value": "Vmmigration Projects Locations Sources Migrating Vms Pause Migration",
					"action": "Vmmigration Projects Locations Sources Migrating Vms Pause Migration",
					"description": "Pauses a migration for a VM. If cycle tasks are running they will be cancelled, preserving source task data. Further replication cycles will not be triggered while the VM is paused.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1alpha1/{{$parameter[\"migratingVm\"]}}:pauseMigration"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources Migrating Vms Resume Migration",
					"value": "Vmmigration Projects Locations Sources Migrating Vms Resume Migration",
					"action": "Vmmigration Projects Locations Sources Migrating Vms Resume Migration",
					"description": "Resumes a migration for a VM. When called on a paused migration, will start the process of uploading data and creating snapshots; when called on a completed cut-over migration, will update the migration to active state and start the process of uploading data and creating snapshots.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1alpha1/{{$parameter[\"migratingVm\"]}}:resumeMigration"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources Migrating Vms Start Migration",
					"value": "Vmmigration Projects Locations Sources Migrating Vms Start Migration",
					"action": "Vmmigration Projects Locations Sources Migrating Vms Start Migration",
					"description": "Starts migration for a VM. Starts the process of uploading data and creating snapshots, in replication cycles scheduled by the policy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1alpha1/{{$parameter[\"migratingVm\"]}}:startMigration"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Target Projects Delete",
					"value": "Vmmigration Projects Locations Target Projects Delete",
					"action": "Vmmigration Projects Locations Target Projects Delete",
					"description": "Deletes a single TargetProject. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1alpha1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Target Projects Get",
					"value": "Vmmigration Projects Locations Target Projects Get",
					"action": "Vmmigration Projects Locations Target Projects Get",
					"description": "Gets details of a single TargetProject. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1alpha1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Target Projects Patch",
					"value": "Vmmigration Projects Locations Target Projects Patch",
					"action": "Vmmigration Projects Locations Target Projects Patch",
					"description": "Updates the parameters of a single TargetProject. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v1alpha1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations List",
					"value": "Vmmigration Projects Locations List",
					"action": "Vmmigration Projects Locations List",
					"description": "Lists information about the supported locations for this service.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1alpha1/{{$parameter[\"name\"]}}/locations"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Operations List",
					"value": "Vmmigration Projects Locations Operations List",
					"action": "Vmmigration Projects Locations Operations List",
					"description": "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1alpha1/{{$parameter[\"name\"]}}/operations"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Cancel",
					"value": "Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Cancel",
					"action": "Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Cancel",
					"description": "Initiates the cancellation of a running cutover job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1alpha1/{{$parameter[\"name\"]}}:cancel"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources Migrating Vms Clone Jobs List",
					"value": "Vmmigration Projects Locations Sources Migrating Vms Clone Jobs List",
					"action": "Vmmigration Projects Locations Sources Migrating Vms Clone Jobs List",
					"description": "Lists CloneJobs of a given migrating VM.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1alpha1/{{$parameter[\"parent\"]}}/cloneJobs"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources Migrating Vms Clone Jobs Create",
					"value": "Vmmigration Projects Locations Sources Migrating Vms Clone Jobs Create",
					"action": "Vmmigration Projects Locations Sources Migrating Vms Clone Jobs Create",
					"description": "Initiates a Clone of a specific migrating VM.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1alpha1/{{$parameter[\"parent\"]}}/cloneJobs"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs List",
					"value": "Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs List",
					"action": "Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs List",
					"description": "Lists CutoverJobs of a given migrating VM.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1alpha1/{{$parameter[\"parent\"]}}/cutoverJobs"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create",
					"value": "Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create",
					"action": "Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create",
					"description": "Initiates a Cutover of a specific migrating VM. The returned LRO is completed when the cutover job resource is created and the job is initiated.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1alpha1/{{$parameter[\"parent\"]}}/cutoverJobs"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources Datacenter Connectors List",
					"value": "Vmmigration Projects Locations Sources Datacenter Connectors List",
					"action": "Vmmigration Projects Locations Sources Datacenter Connectors List",
					"description": "Lists DatacenterConnectors in a given Source.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1alpha1/{{$parameter[\"parent\"]}}/datacenterConnectors"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources Datacenter Connectors Create",
					"value": "Vmmigration Projects Locations Sources Datacenter Connectors Create",
					"action": "Vmmigration Projects Locations Sources Datacenter Connectors Create",
					"description": "Creates a new DatacenterConnector in a given Source.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1alpha1/{{$parameter[\"parent\"]}}/datacenterConnectors"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Groups List",
					"value": "Vmmigration Projects Locations Groups List",
					"action": "Vmmigration Projects Locations Groups List",
					"description": "Lists Groups in a given project and location.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1alpha1/{{$parameter[\"parent\"]}}/groups"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Groups Create",
					"value": "Vmmigration Projects Locations Groups Create",
					"action": "Vmmigration Projects Locations Groups Create",
					"description": "Creates a new Group in a given project and location.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1alpha1/{{$parameter[\"parent\"]}}/groups"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources Migrating Vms List",
					"value": "Vmmigration Projects Locations Sources Migrating Vms List",
					"action": "Vmmigration Projects Locations Sources Migrating Vms List",
					"description": "Lists MigratingVms in a given Source.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1alpha1/{{$parameter[\"parent\"]}}/migratingVms"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources Migrating Vms Create",
					"value": "Vmmigration Projects Locations Sources Migrating Vms Create",
					"action": "Vmmigration Projects Locations Sources Migrating Vms Create",
					"description": "Creates a new MigratingVm in a given Source.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1alpha1/{{$parameter[\"parent\"]}}/migratingVms"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources Migrating Vms Replication Cycles List",
					"value": "Vmmigration Projects Locations Sources Migrating Vms Replication Cycles List",
					"action": "Vmmigration Projects Locations Sources Migrating Vms Replication Cycles List",
					"description": "Lists ReplicationCycles in a given MigratingVM.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1alpha1/{{$parameter[\"parent\"]}}/replicationCycles"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources List",
					"value": "Vmmigration Projects Locations Sources List",
					"action": "Vmmigration Projects Locations Sources List",
					"description": "Lists Sources in a given project and location.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1alpha1/{{$parameter[\"parent\"]}}/sources"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources Create",
					"value": "Vmmigration Projects Locations Sources Create",
					"action": "Vmmigration Projects Locations Sources Create",
					"description": "Creates a new Source in a given project and location.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1alpha1/{{$parameter[\"parent\"]}}/sources"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Target Projects List",
					"value": "Vmmigration Projects Locations Target Projects List",
					"action": "Vmmigration Projects Locations Target Projects List",
					"description": "Lists TargetProjects in a given project. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1alpha1/{{$parameter[\"parent\"]}}/targetProjects"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Target Projects Create",
					"value": "Vmmigration Projects Locations Target Projects Create",
					"action": "Vmmigration Projects Locations Target Projects Create",
					"description": "Creates a new TargetProject in a given project. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1alpha1/{{$parameter[\"parent\"]}}/targetProjects"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources Utilization Reports List",
					"value": "Vmmigration Projects Locations Sources Utilization Reports List",
					"action": "Vmmigration Projects Locations Sources Utilization Reports List",
					"description": "Lists Utilization Reports of the given Source.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1alpha1/{{$parameter[\"parent\"]}}/utilizationReports"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources Utilization Reports Create",
					"value": "Vmmigration Projects Locations Sources Utilization Reports Create",
					"action": "Vmmigration Projects Locations Sources Utilization Reports Create",
					"description": "Creates a new UtilizationReport.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1alpha1/{{$parameter[\"parent\"]}}/utilizationReports"
						}
					}
				},
				{
					"name": "Vmmigration Projects Locations Sources Fetch Inventory",
					"value": "Vmmigration Projects Locations Sources Fetch Inventory",
					"action": "Vmmigration Projects Locations Sources Fetch Inventory",
					"description": "List remote source's inventory of VMs. The remote source is the onprem vCenter (remote in the sense it's not in Compute Engine). The inventory describes the list of existing VMs in that source. Note that this operation lists the VMs on the remote source, as opposed to listing the MigratingVms resources in the vmmigration service.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1alpha1/{{$parameter[\"source\"]}}:fetchInventory"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v1alpha1/{datacenterConnector}:upgradeAppliance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Upgrade Appliance"
					]
				}
			}
		},
		{
			"displayName": "Datacenter Connector",
			"name": "datacenterConnector",
			"required": true,
			"description": "Required. The DatacenterConnector name.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Upgrade Appliance"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"type": "string",
			"default": "",
			"description": "A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).",
			"routing": {
				"send": {
					"property": "requestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Upgrade Appliance"
					]
				}
			}
		},
		{
			"displayName": "POST /v1alpha1/{group}:addGroupMigration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups Add Group Migration"
					]
				}
			}
		},
		{
			"displayName": "Group",
			"name": "group",
			"required": true,
			"description": "Required. The full path name of the Group to add to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups Add Group Migration"
					]
				}
			}
		},
		{
			"displayName": "Migrating Vm",
			"name": "migratingVm",
			"type": "string",
			"default": "",
			"description": "The full path name of the MigratingVm to add.",
			"routing": {
				"send": {
					"property": "migratingVm",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups Add Group Migration"
					]
				}
			}
		},
		{
			"displayName": "POST /v1alpha1/{group}:removeGroupMigration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups Remove Group Migration"
					]
				}
			}
		},
		{
			"displayName": "Group",
			"name": "group",
			"required": true,
			"description": "Required. The name of the Group.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups Remove Group Migration"
					]
				}
			}
		},
		{
			"displayName": "Migrating Vm",
			"name": "migratingVm",
			"type": "string",
			"default": "",
			"description": "The MigratingVm to remove.",
			"routing": {
				"send": {
					"property": "migratingVm",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups Remove Group Migration"
					]
				}
			}
		},
		{
			"displayName": "POST /v1alpha1/{migratingVm}:finalizeMigration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Finalize Migration"
					]
				}
			}
		},
		{
			"displayName": "Migrating Vm",
			"name": "migratingVm",
			"required": true,
			"description": "Required. The name of the MigratingVm.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Finalize Migration"
					]
				}
			}
		},
		{
			"displayName": "POST /v1alpha1/{migratingVm}:pauseMigration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Pause Migration"
					]
				}
			}
		},
		{
			"displayName": "Migrating Vm",
			"name": "migratingVm",
			"required": true,
			"description": "Required. The name of the MigratingVm.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Pause Migration"
					]
				}
			}
		},
		{
			"displayName": "POST /v1alpha1/{migratingVm}:resumeMigration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Resume Migration"
					]
				}
			}
		},
		{
			"displayName": "Migrating Vm",
			"name": "migratingVm",
			"required": true,
			"description": "Required. The name of the MigratingVm.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Resume Migration"
					]
				}
			}
		},
		{
			"displayName": "POST /v1alpha1/{migratingVm}:startMigration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Start Migration"
					]
				}
			}
		},
		{
			"displayName": "Migrating Vm",
			"name": "migratingVm",
			"required": true,
			"description": "Required. The name of the MigratingVm.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Start Migration"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1alpha1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Delete"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The TargetProject name.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Delete"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"description": "Optional. A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "requestId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v1alpha1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Get"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The TargetProject name.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Get"
					]
				}
			}
		},
		{
			"displayName": "View",
			"name": "view",
			"description": "Optional. The level of details of the report. Defaults to FULL",
			"default": "UTILIZATION_REPORT_VIEW_UNSPECIFIED",
			"type": "options",
			"options": [
				{
					"name": "UTILIZATION REPORT VIEW UNSPECIFIED",
					"value": "UTILIZATION_REPORT_VIEW_UNSPECIFIED"
				},
				{
					"name": "BASIC",
					"value": "BASIC"
				},
				{
					"name": "FULL",
					"value": "FULL"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "view",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v1alpha1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Output only. The name of the target project.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Patch"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"description": "A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "requestId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Patch"
					]
				}
			}
		},
		{
			"displayName": "Update Mask",
			"name": "updateMask",
			"description": "Field mask is used to specify the fields to be overwritten in the TargetProject resource by the update. The fields specified in the update_mask are relative to the resource, not the full request. A field will be overwritten if it is in the mask. If the user does not provide a mask then all fields will be overwritten.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "updateMask",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Patch"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time this target project resource was created (not related to when the Compute Engine project it points to was created).",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Patch"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The target project's description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Output only. The name of the target project.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Patch"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"type": "string",
			"default": "",
			"description": "The target project ID (number) or project name.",
			"routing": {
				"send": {
					"property": "project",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Patch"
					]
				}
			}
		},
		{
			"displayName": "Update Time",
			"name": "updateTime",
			"type": "string",
			"default": "",
			"description": "Output only. The last time the target project resource was updated.",
			"routing": {
				"send": {
					"property": "updateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Patch"
					]
				}
			}
		},
		{
			"displayName": "GET /v1alpha1/{name}/locations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The resource that owns the locations collection, if applicable.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "A filter to narrow down results to a preferred subset. The filtering language accepts strings like `\"displayName=tokyo\"`, and is documented in more detail in [AIP-160](https://google.aip.dev/160).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The maximum number of results to return. If not set, the service selects a default.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "A page token received from the `next_page_token` field in the response. Send that page token to receive the subsequent page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1alpha1/{name}/operations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the operation's parent resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "The standard list filter.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The standard list page size.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "The standard list page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1alpha1/{name}:cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Cancel"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The cutover job id",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Cancel"
					]
				}
			}
		},
		{
			"displayName": "GET /v1alpha1/{parent}/cloneJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent, which owns this collection of source VMs.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "Optional. The filter request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs List"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "Optional. the order by fields for the result.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. The maximum number of clone jobs to return. The service may return fewer than this value. If unspecified, at most 500 clone jobs will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Required. A page token, received from a previous `ListCloneJobs` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListCloneJobs` must match the call that provided the page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1alpha1/{parent}/cloneJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The Clone's parent.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Clone Job ID",
			"name": "cloneJobId",
			"description": "Required. The clone job identifier.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cloneJobId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"description": "A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "requestId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Compute Engine Target Details",
			"name": "computeEngineTargetDetails",
			"type": "json",
			"default": "{\n  \"additionalLicenses\": [\n    null\n  ],\n  \"appliedLicense\": {},\n  \"computeScheduling\": {\n    \"nodeAffinities\": [\n      {\n        \"values\": [\n          null\n        ]\n      }\n    ]\n  },\n  \"networkInterfaces\": [\n    {}\n  ],\n  \"networkTags\": [\n    null\n  ]\n}",
			"description": "ComputeEngineTargetDetails is a collection of details for creating a VM in a target Compute Engine project.",
			"routing": {
				"send": {
					"property": "computeEngineTargetDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Compute Engine Vm Details",
			"name": "computeEngineVmDetails",
			"type": "json",
			"default": "{\n  \"appliedLicense\": {},\n  \"computeScheduling\": {\n    \"nodeAffinities\": [\n      {\n        \"values\": [\n          null\n        ]\n      }\n    ]\n  },\n  \"networkInterfaces\": [\n    {}\n  ],\n  \"networkTags\": [\n    null\n  ]\n}",
			"description": "TargetVMDetails is a collection of details for creating a VM in a target Compute Engine project.",
			"routing": {
				"send": {
					"property": "computeEngineVmDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the clone job was created (as an API call, not when it was actually created in the target).",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "endTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the clone job was ended.",
			"routing": {
				"send": {
					"property": "endTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Error",
			"name": "error",
			"type": "json",
			"default": "{\n  \"details\": [\n    null\n  ]\n}",
			"description": "The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).",
			"routing": {
				"send": {
					"property": "error",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Output only. The name of the clone.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "STATE_UNSPECIFIED",
			"description": "Output only. State of the clone job.",
			"options": [
				{
					"name": "STATE UNSPECIFIED",
					"value": "STATE_UNSPECIFIED"
				},
				{
					"name": "PENDING",
					"value": "PENDING"
				},
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				},
				{
					"name": "SUCCEEDED",
					"value": "SUCCEEDED"
				},
				{
					"name": "CANCELLED",
					"value": "CANCELLED"
				},
				{
					"name": "CANCELLING",
					"value": "CANCELLING"
				},
				{
					"name": "ADAPTING OS",
					"value": "ADAPTING_OS"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "State Time",
			"name": "stateTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the state was last updated.",
			"routing": {
				"send": {
					"property": "stateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Steps",
			"name": "steps",
			"type": "json",
			"default": "[\n  {\n    \"adaptingOs\": {},\n    \"instantiatingMigratedVm\": {},\n    \"preparingVmDisks\": {}\n  }\n]",
			"description": "Output only. The clone steps list representing its progress.",
			"routing": {
				"send": {
					"property": "steps",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Target Details",
			"name": "targetDetails",
			"type": "json",
			"default": "{\n  \"appliedLicense\": {},\n  \"computeScheduling\": {\n    \"nodeAffinities\": [\n      {\n        \"values\": [\n          null\n        ]\n      }\n    ]\n  },\n  \"networkInterfaces\": [\n    {}\n  ],\n  \"networkTags\": [\n    null\n  ]\n}",
			"description": "TargetVMDetails is a collection of details for creating a VM in a target Compute Engine project.",
			"routing": {
				"send": {
					"property": "targetDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Clone Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1alpha1/{parent}/cutoverJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent, which owns this collection of migrating VMs.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "Optional. The filter request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs List"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "Optional. the order by fields for the result.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. The maximum number of cutover jobs to return. The service may return fewer than this value. If unspecified, at most 500 cutover jobs will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Required. A page token, received from a previous `ListCutoverJobs` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListCutoverJobs` must match the call that provided the page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1alpha1/{parent}/cutoverJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The Cutover's parent.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Cutover Job ID",
			"name": "cutoverJobId",
			"description": "Required. The cutover job identifier.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cutoverJobId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"description": "A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "requestId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Compute Engine Target Details",
			"name": "computeEngineTargetDetails",
			"type": "json",
			"default": "{\n  \"additionalLicenses\": [\n    null\n  ],\n  \"appliedLicense\": {},\n  \"computeScheduling\": {\n    \"nodeAffinities\": [\n      {\n        \"values\": [\n          null\n        ]\n      }\n    ]\n  },\n  \"networkInterfaces\": [\n    {}\n  ],\n  \"networkTags\": [\n    null\n  ]\n}",
			"description": "ComputeEngineTargetDetails is a collection of details for creating a VM in a target Compute Engine project.",
			"routing": {
				"send": {
					"property": "computeEngineTargetDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Compute Engine Vm Details",
			"name": "computeEngineVmDetails",
			"type": "json",
			"default": "{\n  \"appliedLicense\": {},\n  \"computeScheduling\": {\n    \"nodeAffinities\": [\n      {\n        \"values\": [\n          null\n        ]\n      }\n    ]\n  },\n  \"networkInterfaces\": [\n    {}\n  ],\n  \"networkTags\": [\n    null\n  ]\n}",
			"description": "TargetVMDetails is a collection of details for creating a VM in a target Compute Engine project.",
			"routing": {
				"send": {
					"property": "computeEngineVmDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the cutover job was created (as an API call, not when it was actually created in the target).",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "endTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the cutover job had finished.",
			"routing": {
				"send": {
					"property": "endTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Error",
			"name": "error",
			"type": "json",
			"default": "{\n  \"details\": [\n    null\n  ]\n}",
			"description": "The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).",
			"routing": {
				"send": {
					"property": "error",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Output only. The name of the cutover job.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Progress",
			"name": "progress",
			"type": "number",
			"default": 0,
			"description": "Output only. The current progress in percentage of the cutover job.",
			"routing": {
				"send": {
					"property": "progress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Progress Percent",
			"name": "progressPercent",
			"type": "number",
			"default": 0,
			"description": "Output only. The current progress in percentage of the cutover job.",
			"routing": {
				"send": {
					"property": "progressPercent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "STATE_UNSPECIFIED",
			"description": "Output only. State of the cutover job.",
			"options": [
				{
					"name": "STATE UNSPECIFIED",
					"value": "STATE_UNSPECIFIED"
				},
				{
					"name": "PENDING",
					"value": "PENDING"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				},
				{
					"name": "SUCCEEDED",
					"value": "SUCCEEDED"
				},
				{
					"name": "CANCELLED",
					"value": "CANCELLED"
				},
				{
					"name": "CANCELLING",
					"value": "CANCELLING"
				},
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "ADAPTING OS",
					"value": "ADAPTING_OS"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "State Message",
			"name": "stateMessage",
			"type": "string",
			"default": "",
			"description": "Output only. A message providing possible extra details about the current state.",
			"routing": {
				"send": {
					"property": "stateMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "State Time",
			"name": "stateTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the state was last updated.",
			"routing": {
				"send": {
					"property": "stateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Steps",
			"name": "steps",
			"type": "json",
			"default": "[\n  {\n    \"finalSync\": {\n      \"error\": {\n        \"details\": [\n          null\n        ]\n      },\n      \"steps\": [\n        {\n          \"initializingReplication\": {},\n          \"postProcessing\": {},\n          \"replicating\": {}\n        }\n      ],\n      \"warnings\": [\n        {\n          \"actionItem\": {},\n          \"helpLinks\": [\n            {}\n          ],\n          \"warningMessage\": {}\n        }\n      ]\n    },\n    \"instantiatingMigratedVm\": {},\n    \"preparingVmDisks\": {},\n    \"previousReplicationCycle\": {},\n    \"shuttingDownSourceVm\": {}\n  }\n]",
			"description": "Output only. The cutover steps list representing its progress.",
			"routing": {
				"send": {
					"property": "steps",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Target Details",
			"name": "targetDetails",
			"type": "json",
			"default": "{\n  \"appliedLicense\": {},\n  \"computeScheduling\": {\n    \"nodeAffinities\": [\n      {\n        \"values\": [\n          null\n        ]\n      }\n    ]\n  },\n  \"networkInterfaces\": [\n    {}\n  ],\n  \"networkTags\": [\n    null\n  ]\n}",
			"description": "TargetVMDetails is a collection of details for creating a VM in a target Compute Engine project.",
			"routing": {
				"send": {
					"property": "targetDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1alpha1/{parent}/datacenterConnectors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent, which owns this collection of connectors.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "Optional. The filter request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors List"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "Optional. the order by fields for the result.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. The maximum number of connectors to return. The service may return fewer than this value. If unspecified, at most 500 sources will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Required. A page token, received from a previous `ListDatacenterConnectors` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListDatacenterConnectors` must match the call that provided the page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1alpha1/{parent}/datacenterConnectors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The DatacenterConnector's parent. Required. The Source in where the new DatacenterConnector will be created. For example: `projects/my-project/locations/us-central1/sources/my-source`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Create"
					]
				}
			}
		},
		{
			"displayName": "Datacenter Connector ID",
			"name": "datacenterConnectorId",
			"description": "Required. The datacenterConnector identifier.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "datacenterConnectorId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Create"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"description": "A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "requestId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Create"
					]
				}
			}
		},
		{
			"displayName": "Appliance Infrastructure Version",
			"name": "applianceInfrastructureVersion",
			"type": "string",
			"default": "",
			"description": "Output only. Appliance OVA version. This is the OVA which is manually installed by the user and contains the infrastructure for the automatically updatable components on the appliance.",
			"routing": {
				"send": {
					"property": "applianceInfrastructureVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Create"
					]
				}
			}
		},
		{
			"displayName": "Appliance Software Version",
			"name": "applianceSoftwareVersion",
			"type": "string",
			"default": "",
			"description": "Output only. Appliance last installed update bundle version. This is the version of the automatically updatable components on the appliance.",
			"routing": {
				"send": {
					"property": "applianceSoftwareVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Create"
					]
				}
			}
		},
		{
			"displayName": "Available Versions",
			"name": "availableVersions",
			"type": "json",
			"default": "{\n  \"inPlaceUpdate\": {},\n  \"newDeployableAppliance\": {}\n}",
			"description": "Holds informatiom about the available versions for upgrade.",
			"routing": {
				"send": {
					"property": "availableVersions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Create"
					]
				}
			}
		},
		{
			"displayName": "Bucket",
			"name": "bucket",
			"type": "string",
			"default": "",
			"description": "Output only. The communication channel between the datacenter connector and Google Cloud.",
			"routing": {
				"send": {
					"property": "bucket",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the connector was created (as an API call, not when it was actually installed).",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Create"
					]
				}
			}
		},
		{
			"displayName": "Error",
			"name": "error",
			"type": "json",
			"default": "{\n  \"details\": [\n    null\n  ]\n}",
			"description": "The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).",
			"routing": {
				"send": {
					"property": "error",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Output only. The connector's name.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Create"
					]
				}
			}
		},
		{
			"displayName": "Registration ID",
			"name": "registrationId",
			"type": "string",
			"default": "",
			"description": "Immutable. A unique key for this connector. This key is internal to the OVA connector and is supplied with its creation during the registration process and can not be modified.",
			"routing": {
				"send": {
					"property": "registrationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Create"
					]
				}
			}
		},
		{
			"displayName": "Service Account",
			"name": "serviceAccount",
			"type": "string",
			"default": "",
			"description": "The service account to use in the connector when communicating with the cloud.",
			"routing": {
				"send": {
					"property": "serviceAccount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Create"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "STATE_UNSPECIFIED",
			"description": "Output only. State of the DatacenterConnector, as determined by the health checks.",
			"options": [
				{
					"name": "STATE UNSPECIFIED",
					"value": "STATE_UNSPECIFIED"
				},
				{
					"name": "PENDING",
					"value": "PENDING"
				},
				{
					"name": "OFFLINE",
					"value": "OFFLINE"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				},
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Create"
					]
				}
			}
		},
		{
			"displayName": "State Time",
			"name": "stateTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the state was last set.",
			"routing": {
				"send": {
					"property": "stateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Create"
					]
				}
			}
		},
		{
			"displayName": "Update Time",
			"name": "updateTime",
			"type": "string",
			"default": "",
			"description": "Output only. The last time the connector was updated with an API call.",
			"routing": {
				"send": {
					"property": "updateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Create"
					]
				}
			}
		},
		{
			"displayName": "Upgrade Status",
			"name": "upgradeStatus",
			"type": "json",
			"default": "{\n  \"error\": {\n    \"details\": [\n      null\n    ]\n  }\n}",
			"description": "UpgradeStatus contains information about upgradeAppliance operation.",
			"routing": {
				"send": {
					"property": "upgradeStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Create"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"type": "string",
			"default": "",
			"description": "The version running in the DatacenterConnector. This is supplied by the OVA connector during the registration process and can not be modified.",
			"routing": {
				"send": {
					"property": "version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Datacenter Connectors Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1alpha1/{parent}/groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent, which owns this collection of groups.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "Optional. The filter request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups List"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "Optional. the order by fields for the result.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. The maximum number of groups to return. The service may return fewer than this value. If unspecified, at most 500 groups will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Required. A page token, received from a previous `ListGroups` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListGroups` must match the call that provided the page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1alpha1/{parent}/groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The Group's parent.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups Create"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"description": "Required. The group identifier.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "groupId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups Create"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"description": "A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "requestId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The create time timestamp.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "User-provided description of the group.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups Create"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"description": "Display name is a user defined name for this group which can be updated.",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Output only. The Group name.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups Create"
					]
				}
			}
		},
		{
			"displayName": "Update Time",
			"name": "updateTime",
			"type": "string",
			"default": "",
			"description": "Output only. The update time timestamp.",
			"routing": {
				"send": {
					"property": "updateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Groups Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1alpha1/{parent}/migratingVms",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent, which owns this collection of MigratingVms.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "Optional. The filter request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms List"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "Optional. the order by fields for the result.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. The maximum number of migrating VMs to return. The service may return fewer than this value. If unspecified, at most 500 migrating VMs will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Required. A page token, received from a previous `ListMigratingVms` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListMigratingVms` must match the call that provided the page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms List"
					]
				}
			}
		},
		{
			"displayName": "View",
			"name": "view",
			"description": "Optional. The level of details of each migrating VM.",
			"default": "MIGRATING_VM_VIEW_UNSPECIFIED",
			"type": "options",
			"options": [
				{
					"name": "MIGRATING VM VIEW UNSPECIFIED",
					"value": "MIGRATING_VM_VIEW_UNSPECIFIED"
				},
				{
					"name": "MIGRATING VM VIEW BASIC",
					"value": "MIGRATING_VM_VIEW_BASIC"
				},
				{
					"name": "MIGRATING VM VIEW FULL",
					"value": "MIGRATING_VM_VIEW_FULL"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "view",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1alpha1/{parent}/migratingVms",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The MigratingVm's parent.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Migrating Vm ID",
			"name": "migratingVmId",
			"description": "Required. The migratingVm identifier.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "migratingVmId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"description": "A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "requestId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "AWS Source Vm Details",
			"name": "awsSourceVmDetails",
			"type": "json",
			"default": "{}",
			"description": "Represent the source AWS VM details.",
			"routing": {
				"send": {
					"property": "awsSourceVmDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Compute Engine Target Defaults",
			"name": "computeEngineTargetDefaults",
			"type": "json",
			"default": "{\n  \"additionalLicenses\": [\n    null\n  ],\n  \"appliedLicense\": {},\n  \"computeScheduling\": {\n    \"nodeAffinities\": [\n      {\n        \"values\": [\n          null\n        ]\n      }\n    ]\n  },\n  \"networkInterfaces\": [\n    {}\n  ],\n  \"networkTags\": [\n    null\n  ]\n}",
			"description": "ComputeEngineTargetDefaults is a collection of details for creating a VM in a target Compute Engine project.",
			"routing": {
				"send": {
					"property": "computeEngineTargetDefaults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Compute Engine Vm Defaults",
			"name": "computeEngineVmDefaults",
			"type": "json",
			"default": "{\n  \"appliedLicense\": {},\n  \"computeScheduling\": {\n    \"nodeAffinities\": [\n      {\n        \"values\": [\n          null\n        ]\n      }\n    ]\n  },\n  \"networkInterfaces\": [\n    {}\n  ],\n  \"networkTags\": [\n    null\n  ]\n}",
			"description": "TargetVMDetails is a collection of details for creating a VM in a target Compute Engine project.",
			"routing": {
				"send": {
					"property": "computeEngineVmDefaults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the migrating VM was created (this refers to this resource and not to the time it was installed in the source).",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Current Sync Info",
			"name": "currentSyncInfo",
			"type": "json",
			"default": "{\n  \"error\": {\n    \"details\": [\n      null\n    ]\n  },\n  \"steps\": [\n    {\n      \"initializingReplication\": {},\n      \"postProcessing\": {},\n      \"replicating\": {}\n    }\n  ],\n  \"warnings\": [\n    {\n      \"actionItem\": {},\n      \"helpLinks\": [\n        {}\n      ],\n      \"warningMessage\": {}\n    }\n  ]\n}",
			"description": "ReplicationCycle contains information about the current replication cycle status.",
			"routing": {
				"send": {
					"property": "currentSyncInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Cutover Forecast",
			"name": "cutoverForecast",
			"type": "json",
			"default": "{}",
			"description": "CutoverForecast holds information about future CutoverJobs of a MigratingVm.",
			"routing": {
				"send": {
					"property": "cutoverForecast",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description attached to the migrating VM by the user.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"description": "The display name attached to the MigratingVm by the user.",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Error",
			"name": "error",
			"type": "json",
			"default": "{\n  \"details\": [\n    null\n  ]\n}",
			"description": "The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).",
			"routing": {
				"send": {
					"property": "error",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Group",
			"name": "group",
			"type": "string",
			"default": "",
			"description": "Output only. The group this migrating vm is included in, if any. The group is represented by the full path of the appropriate Group resource.",
			"routing": {
				"send": {
					"property": "group",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "{}",
			"description": "The labels of the migrating VM.",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Last Replication Cycle",
			"name": "lastReplicationCycle",
			"type": "json",
			"default": "{\n  \"error\": {\n    \"details\": [\n      null\n    ]\n  },\n  \"steps\": [\n    {\n      \"initializingReplication\": {},\n      \"postProcessing\": {},\n      \"replicating\": {}\n    }\n  ],\n  \"warnings\": [\n    {\n      \"actionItem\": {},\n      \"helpLinks\": [\n        {}\n      ],\n      \"warningMessage\": {}\n    }\n  ]\n}",
			"description": "ReplicationCycle contains information about the current replication cycle status.",
			"routing": {
				"send": {
					"property": "lastReplicationCycle",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Last Sync",
			"name": "lastSync",
			"type": "json",
			"default": "{}",
			"description": "ReplicationSync contain information about the last replica sync to the cloud.",
			"routing": {
				"send": {
					"property": "lastSync",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Output only. The identifier of the MigratingVm.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Policy",
			"name": "policy",
			"type": "json",
			"default": "{}",
			"description": "A policy for scheduling replications.",
			"routing": {
				"send": {
					"property": "policy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Recent Clone Jobs",
			"name": "recentCloneJobs",
			"type": "json",
			"default": "[\n  {\n    \"computeEngineTargetDetails\": {\n      \"additionalLicenses\": [\n        null\n      ],\n      \"appliedLicense\": {},\n      \"computeScheduling\": {\n        \"nodeAffinities\": [\n          {\n            \"values\": [\n              null\n            ]\n          }\n        ]\n      },\n      \"networkInterfaces\": [\n        {}\n      ],\n      \"networkTags\": [\n        null\n      ]\n    },\n    \"computeEngineVmDetails\": {\n      \"appliedLicense\": {},\n      \"computeScheduling\": {},\n      \"networkInterfaces\": [\n        {}\n      ],\n      \"networkTags\": [\n        null\n      ]\n    },\n    \"error\": {\n      \"details\": [\n        null\n      ]\n    },\n    \"steps\": [\n      {\n        \"adaptingOs\": {},\n        \"instantiatingMigratedVm\": {},\n        \"preparingVmDisks\": {}\n      }\n    ],\n    \"targetDetails\": {}\n  }\n]",
			"description": "Output only. The recent clone jobs performed on the migrating VM. This field holds the vm's last completed clone job and the vm's running clone job, if one exists. Note: To have this field populated you need to explicitly request it via the \"view\" parameter of the Get/List request.",
			"routing": {
				"send": {
					"property": "recentCloneJobs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Recent Cutover Jobs",
			"name": "recentCutoverJobs",
			"type": "json",
			"default": "[\n  {\n    \"computeEngineTargetDetails\": {\n      \"additionalLicenses\": [\n        null\n      ],\n      \"appliedLicense\": {},\n      \"computeScheduling\": {\n        \"nodeAffinities\": [\n          {\n            \"values\": [\n              null\n            ]\n          }\n        ]\n      },\n      \"networkInterfaces\": [\n        {}\n      ],\n      \"networkTags\": [\n        null\n      ]\n    },\n    \"computeEngineVmDetails\": {\n      \"appliedLicense\": {},\n      \"computeScheduling\": {},\n      \"networkInterfaces\": [\n        {}\n      ],\n      \"networkTags\": [\n        null\n      ]\n    },\n    \"error\": {\n      \"details\": [\n        null\n      ]\n    },\n    \"steps\": [\n      {\n        \"finalSync\": {\n          \"error\": {},\n          \"steps\": [\n            {\n              \"initializingReplication\": {},\n              \"postProcessing\": {},\n              \"replicating\": {}\n            }\n          ],\n          \"warnings\": [\n            {\n              \"actionItem\": {},\n              \"helpLinks\": [\n                {}\n              ],\n              \"warningMessage\": {}\n            }\n          ]\n        },\n        \"instantiatingMigratedVm\": {},\n        \"preparingVmDisks\": {},\n        \"previousReplicationCycle\": {},\n        \"shuttingDownSourceVm\": {}\n      }\n    ],\n    \"targetDetails\": {}\n  }\n]",
			"description": "Output only. The recent cutover jobs performed on the migrating VM. This field holds the vm's last completed cutover job and the vm's running cutover job, if one exists. Note: To have this field populated you need to explicitly request it via the \"view\" parameter of the Get/List request.",
			"routing": {
				"send": {
					"property": "recentCutoverJobs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Source Vm ID",
			"name": "sourceVmId",
			"type": "string",
			"default": "",
			"description": "The unique ID of the VM in the source. The VM's name in vSphere can be changed, so this is not the VM's name but rather its moRef id. This id is of the form vm-.",
			"routing": {
				"send": {
					"property": "sourceVmId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "STATE_UNSPECIFIED",
			"description": "Output only. State of the MigratingVm.",
			"options": [
				{
					"name": "STATE UNSPECIFIED",
					"value": "STATE_UNSPECIFIED"
				},
				{
					"name": "PENDING",
					"value": "PENDING"
				},
				{
					"name": "READY",
					"value": "READY"
				},
				{
					"name": "FIRST SYNC",
					"value": "FIRST_SYNC"
				},
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "CUTTING OVER",
					"value": "CUTTING_OVER"
				},
				{
					"name": "CUTOVER",
					"value": "CUTOVER"
				},
				{
					"name": "FINAL SYNC",
					"value": "FINAL_SYNC"
				},
				{
					"name": "PAUSED",
					"value": "PAUSED"
				},
				{
					"name": "FINALIZING",
					"value": "FINALIZING"
				},
				{
					"name": "FINALIZED",
					"value": "FINALIZED"
				},
				{
					"name": "ERROR",
					"value": "ERROR"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "State Time",
			"name": "stateTime",
			"type": "string",
			"default": "",
			"description": "Output only. The last time the migrating VM state was updated.",
			"routing": {
				"send": {
					"property": "stateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Target Defaults",
			"name": "targetDefaults",
			"type": "json",
			"default": "{\n  \"appliedLicense\": {},\n  \"computeScheduling\": {\n    \"nodeAffinities\": [\n      {\n        \"values\": [\n          null\n        ]\n      }\n    ]\n  },\n  \"networkInterfaces\": [\n    {}\n  ],\n  \"networkTags\": [\n    null\n  ]\n}",
			"description": "TargetVMDetails is a collection of details for creating a VM in a target Compute Engine project.",
			"routing": {
				"send": {
					"property": "targetDefaults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "Update Time",
			"name": "updateTime",
			"type": "string",
			"default": "",
			"description": "Output only. The last time the migrating VM resource was updated.",
			"routing": {
				"send": {
					"property": "updateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1alpha1/{parent}/replicationCycles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Replication Cycles List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent, which owns this collection of ReplicationCycles.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Replication Cycles List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "Optional. The filter request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Replication Cycles List"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "Optional. the order by fields for the result.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Replication Cycles List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. The maximum number of replication cycles to return. The service may return fewer than this value. If unspecified, at most 100 migrating VMs will be returned. The maximum value is 100; values above 100 will be coerced to 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Replication Cycles List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Required. A page token, received from a previous `ListReplicationCycles` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListReplicationCycles` must match the call that provided the page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Migrating Vms Replication Cycles List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1alpha1/{parent}/sources",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent, which owns this collection of sources.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "Optional. The filter request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources List"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "Optional. the order by fields for the result.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. The maximum number of sources to return. The service may return fewer than this value. If unspecified, at most 500 sources will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Required. A page token, received from a previous `ListSources` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListSources` must match the call that provided the page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1alpha1/{parent}/sources",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The Source's parent.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Create"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"description": "A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "requestId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Create"
					]
				}
			}
		},
		{
			"displayName": "Source ID",
			"name": "sourceId",
			"description": "Required. The source identifier.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sourceId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Create"
					]
				}
			}
		},
		{
			"displayName": "AWS",
			"name": "aws",
			"type": "json",
			"default": "{\n  \"accessKeyCreds\": {},\n  \"error\": {\n    \"details\": [\n      null\n    ]\n  },\n  \"inventorySecurityGroupNames\": [\n    null\n  ],\n  \"inventoryTagList\": [\n    {}\n  ]\n}",
			"description": "AwsSourceDetails message describes a specific source details for the AWS source type.",
			"routing": {
				"send": {
					"property": "aws",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The create time timestamp.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "User-provided description of the source.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Create"
					]
				}
			}
		},
		{
			"displayName": "Error",
			"name": "error",
			"type": "json",
			"default": "{\n  \"details\": [\n    null\n  ]\n}",
			"description": "The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).",
			"routing": {
				"send": {
					"property": "error",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Create"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "{}",
			"description": "The labels of the source.",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Output only. The Source name.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Create"
					]
				}
			}
		},
		{
			"displayName": "Update Time",
			"name": "updateTime",
			"type": "string",
			"default": "",
			"description": "Output only. The update time timestamp.",
			"routing": {
				"send": {
					"property": "updateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Create"
					]
				}
			}
		},
		{
			"displayName": "Vmware",
			"name": "vmware",
			"type": "json",
			"default": "{}",
			"description": "VmwareSourceDetails message describes a specific source details for the vmware source type.",
			"routing": {
				"send": {
					"property": "vmware",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1alpha1/{parent}/targetProjects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent, which owns this collection of targets.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "Optional. The filter request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects List"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "Optional. the order by fields for the result.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. The maximum number of targets to return. The service may return fewer than this value. If unspecified, at most 500 targets will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Required. A page token, received from a previous `ListTargets` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListTargets` must match the call that provided the page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1alpha1/{parent}/targetProjects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The TargetProject's parent.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Create"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"description": "A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "requestId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Create"
					]
				}
			}
		},
		{
			"displayName": "Target Project ID",
			"name": "targetProjectId",
			"description": "Required. The target_project identifier.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "targetProjectId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time this target project resource was created (not related to when the Compute Engine project it points to was created).",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The target project's description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Output only. The name of the target project.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Create"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"type": "string",
			"default": "",
			"description": "The target project ID (number) or project name.",
			"routing": {
				"send": {
					"property": "project",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Create"
					]
				}
			}
		},
		{
			"displayName": "Update Time",
			"name": "updateTime",
			"type": "string",
			"default": "",
			"description": "Output only. The last time the target project resource was updated.",
			"routing": {
				"send": {
					"property": "updateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Target Projects Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1alpha1/{parent}/utilizationReports",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The Utilization Reports parent.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "Optional. The filter request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports List"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "Optional. the order by fields for the result.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. The maximum number of reports to return. The service may return fewer than this value. If unspecified, at most 500 reports will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Required. A page token, received from a previous `ListUtilizationReports` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListUtilizationReports` must match the call that provided the page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports List"
					]
				}
			}
		},
		{
			"displayName": "View",
			"name": "view",
			"description": "Optional. The level of details of each report. Defaults to BASIC.",
			"default": "UTILIZATION_REPORT_VIEW_UNSPECIFIED",
			"type": "options",
			"options": [
				{
					"name": "UTILIZATION REPORT VIEW UNSPECIFIED",
					"value": "UTILIZATION_REPORT_VIEW_UNSPECIFIED"
				},
				{
					"name": "BASIC",
					"value": "BASIC"
				},
				{
					"name": "FULL",
					"value": "FULL"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "view",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1alpha1/{parent}/utilizationReports",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The Utilization Report's parent.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports Create"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"description": "A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "requestId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports Create"
					]
				}
			}
		},
		{
			"displayName": "Utilization Report ID",
			"name": "utilizationReportId",
			"description": "Required. The ID to use for the report, which will become the final component of the reports's resource name. This value maximum length is 63 characters, and valid characters are /a-z-/. It must start with an english letter and must not end with a hyphen.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "utilizationReportId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the report was created (this refers to the time of the request, not the time the report creation completed).",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports Create"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"description": "The report display name, as assigned by the user.",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports Create"
					]
				}
			}
		},
		{
			"displayName": "Error",
			"name": "error",
			"type": "json",
			"default": "{\n  \"details\": [\n    null\n  ]\n}",
			"description": "The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).",
			"routing": {
				"send": {
					"property": "error",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports Create"
					]
				}
			}
		},
		{
			"displayName": "Frame End Time",
			"name": "frameEndTime",
			"type": "string",
			"default": "",
			"description": "Output only. The point in time when the time frame ends. Notice that the time frame is counted backwards. For instance if the \"frame_end_time\" value is 2021/01/20 and the time frame is WEEK then the report covers the week between 2021/01/20 and 2021/01/14.",
			"routing": {
				"send": {
					"property": "frameEndTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Output only. The report unique name.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports Create"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "STATE_UNSPECIFIED",
			"description": "Output only. Current state of the report.",
			"options": [
				{
					"name": "STATE UNSPECIFIED",
					"value": "STATE_UNSPECIFIED"
				},
				{
					"name": "CREATING",
					"value": "CREATING"
				},
				{
					"name": "SUCCEEDED",
					"value": "SUCCEEDED"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports Create"
					]
				}
			}
		},
		{
			"displayName": "State Time",
			"name": "stateTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the state was last set.",
			"routing": {
				"send": {
					"property": "stateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports Create"
					]
				}
			}
		},
		{
			"displayName": "Time Frame",
			"name": "timeFrame",
			"type": "options",
			"default": "TIME_FRAME_UNSPECIFIED",
			"description": "Time frame of the report.",
			"options": [
				{
					"name": "TIME FRAME UNSPECIFIED",
					"value": "TIME_FRAME_UNSPECIFIED"
				},
				{
					"name": "WEEK",
					"value": "WEEK"
				},
				{
					"name": "MONTH",
					"value": "MONTH"
				},
				{
					"name": "YEAR",
					"value": "YEAR"
				}
			],
			"routing": {
				"send": {
					"property": "timeFrame",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports Create"
					]
				}
			}
		},
		{
			"displayName": "Vm Count",
			"name": "vmCount",
			"type": "number",
			"default": 0,
			"description": "Output only. Total number of VMs included in the report.",
			"routing": {
				"send": {
					"property": "vmCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports Create"
					]
				}
			}
		},
		{
			"displayName": "Vms",
			"name": "vms",
			"type": "json",
			"default": "[\n  {\n    \"utilization\": {},\n    \"vmwareVmDetails\": {}\n  }\n]",
			"description": "List of utilization information per VM. When sent as part of the request, the \"vm_id\" field is used in order to specify which VMs to include in the report. In that case all other fields are ignored.",
			"routing": {
				"send": {
					"property": "vms",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports Create"
					]
				}
			}
		},
		{
			"displayName": "Vms Count",
			"name": "vmsCount",
			"type": "number",
			"default": 0,
			"description": "Output only. Total number of VMs included in the report.",
			"routing": {
				"send": {
					"property": "vmsCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Utilization Reports Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1alpha1/{source}:fetchInventory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Fetch Inventory"
					]
				}
			}
		},
		{
			"displayName": "Source",
			"name": "source",
			"required": true,
			"description": "Required. The name of the Source.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Fetch Inventory"
					]
				}
			}
		},
		{
			"displayName": "Force Refresh",
			"name": "forceRefresh",
			"description": "If this flag is set to true, the source will be queried instead of using cached results. Using this flag will make the call slower.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "forceRefresh",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Fetch Inventory"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The maximum number of VMs to return. The service may return fewer than this value. For AWS source: If unspecified, at most 500 VMs will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000. For VMWare source: If unspecified, all VMs will be returned. There is no limit for maximum value.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Fetch Inventory"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "A page token, received from a previous `FetchInventory` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `FetchInventory` must match the call that provided the page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Vmmigration Projects Locations Sources Fetch Inventory"
					]
				}
			}
		},
];
