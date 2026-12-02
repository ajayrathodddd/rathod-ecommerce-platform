import argparse
import json
import sqlite3
from pathlib import Path


TABLES = {
    "users": "auth_user",
    "products": "app_product",
    "reviews": "app_review",
    "orders": "app_order",
    "orderItems": "app_orderitem",
    "shippingAddresses": "app_shippingaddress",
}


def export_database(database_path, output_path):
    connection = sqlite3.connect(database_path)
    connection.row_factory = sqlite3.Row
    available = {
        row["name"]
        for row in connection.execute(
            "SELECT name FROM sqlite_master WHERE type = 'table'"
        )
    }

    missing = set(TABLES.values()) - available
    if missing:
        raise RuntimeError(f"SQLite database is missing expected tables: {sorted(missing)}")

    data = {
        key: [dict(row) for row in connection.execute(f'SELECT * FROM "{table}"')]
        for key, table in TABLES.items()
    }
    connection.close()

    output = Path(output_path)
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(data, indent=2), encoding="utf-8")
    totals = ", ".join(f"{key}={len(rows)}" for key, rows in data.items())
    print(f"Exported {totals} to {output.resolve()}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(
        description="Export Django application tables to a private JSON migration file."
    )
    parser.add_argument("--database", required=True, help="Path to Django db.sqlite3")
    parser.add_argument("--output", required=True, help="Path for the private JSON export")
    args = parser.parse_args()
    export_database(args.database, args.output)
