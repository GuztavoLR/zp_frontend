import QuotesFirebaseDataService from "./quotes.firebase.data.service";

async function main() {
  try {
    console.log("===== Rodando debugSample (antes) =====");
    await QuotesFirebaseDataService.debugSample();

    console.log("===== Rodando backfillCompositeKeys =====");
    const result = await QuotesFirebaseDataService.backfillCompositeKeys();
    console.log("Backfill result:", result);

    console.log("===== Rodando debugSample (depois) =====");
    await QuotesFirebaseDataService.debugSample();
  } catch (error) {
    console.error("Erro ao rodar script:", error);
  } finally {
    process.exit(0); // encerra o processo Node
  }
}

main();
