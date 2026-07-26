import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingCategory } from './data-audit-finding-category.enum';

@InputType()
export class EnumDataAuditFindingCategoryFieldUpdateOperationsInput {

    @Field(() => DataAuditFindingCategory, {nullable:true})
    set?: keyof typeof DataAuditFindingCategory;
}
