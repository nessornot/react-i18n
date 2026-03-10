import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const RandomMessages = () => {
	const { t } = useTranslation();

	const [count, setCount] = useState<number>(0);
	const [date, setDate] = useState<string>("");

	useEffect(() => {
		const random = Math.floor(Math.random() * 10) + 1;
		setCount(random);

		const now = new Date();

		const formatted = now.toLocaleString("ru-RU", {
			day: "2-digit",
			month: "short",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit"
		});

		setDate(formatted);
	}, []);

	return (
		<div>
			{t("messages", { count })} ({date})
		</div>
	);
};

export default RandomMessages;
