import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingCategory } from './data-audit-finding-category.enum';

@InputType()
export class NestedEnumDataAuditFindingCategoryFilter {

    @Field(() => DataAuditFindingCategory, {nullable:true})
    equals?: keyof typeof DataAuditFindingCategory;

    @Field(() => [DataAuditFindingCategory], {nullable:true})
    in?: Array<keyof typeof DataAuditFindingCategory>;

    @Field(() => [DataAuditFindingCategory], {nullable:true})
    notIn?: Array<keyof typeof DataAuditFindingCategory>;

    @Field(() => NestedEnumDataAuditFindingCategoryFilter, {nullable:true})
    not?: NestedEnumDataAuditFindingCategoryFilter;
}
