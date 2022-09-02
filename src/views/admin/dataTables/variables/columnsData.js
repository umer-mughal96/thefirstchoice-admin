export const columnsDataDevelopment = [
  {
    Header: "NAME",
    accessor: "name",
  },
  {
    Header: "TECH",
    accessor: "tech",
  },
  {
    Header: "DATE",
    accessor: "date",
  },
  {
    Header: "PROGRESS",
    accessor: "progress",
  },
];

export const columnsDataCheck = [
  {
    Header: "NAME",
    accessor: "name",
  },
  {
    Header: "PROGRESS",
    accessor: "progress",
  },
  {
    Header: "QUANTITY",
    accessor: "quantity",
  },
  {
    Header: "DATE",
    accessor: "date",
  },
];

export const columnsDataColumns = [
  {
    Header: "NAME",
    accessor: "name",
  },
  {
    Header: "PROGRESS",
    accessor: "progress",
  },
  {
    Header: "QUANTITY",
    accessor: "quantity",
  },
  {
    Header: "DATE",
    accessor: "date",
  },
];

export const columnsDataComplex = [
  {
    Header: "USERNAME",
    accessor: "username",
  },
  {
    Header: "ACC STATUS",
    accessor: "activated",
  },
  {
    Header: "DATE",
    accessor: "createdAt",
  },
  {
    Header: "MEMBERSHIP",
    accessor: "membershipId",
  },
];





export const usersColumnData = [
  {
    Header: "USERNAME",
    accessor: "username",
  },
  {
    Header: "ACC STATUS",
    accessor: "activated",
  },
  {
    Header: "BLOCK STATUS",
    accessor: "blocked",
  },
  {
    Header: "DATE",
    accessor: "createdAt",
  },
  {
    Header: "MEMBERSHIP",
    accessor: "membershipId",
  },
];


export const fundsColumnData = [
	{
	  Header: "USERNAME",
	  accessor: "userId.username",
	},
	{
		Header: "AMOUNT",
		accessor: "amount",
	  },
	  {
		Header: "REASON",
		accessor: "reason",
	  },
	{
	  Header: "FUND STATUS",
	  accessor: "status",
	},
	{
	  Header: "DATE",
	  accessor: "createdAt",
	},
	{
	  Header: "TRANSACTION ID",
	  accessor: "transactionId",
	},
  ];



  export const withdrawColumnData = [
    {
      Header: "USERNAME",
      accessor: "userId.username",
    },
    {
      Header: "DATE",
      accessor: "createdAt",
    },
    {
      Header: "AMOUNT",
      accessor: "amount",
    },
    {
      Header: "TRX ID",
      accessor: "txId",
    },
    {
      Header: "REASON",
      accessor: 'reason'
    },
    {
      Header: "STATUS",
      accessor: 'status'
    }
    ];


    export const userSupportColumnData = [
      {
        Header: "USERNAME",
        accessor: "userId.username",
      },
      {
        Header: "DATE",
        accessor: "createdAt",
      },
      {
        Header: "TICKET NO",
        accessor: "ticketNumber",
      },
      {
        Header: "STATUS",
        accessor: 'status'
      }
      ];
  