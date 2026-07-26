import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingCategory } from './data-audit-finding-category.enum';
import { NestedEnumDataAuditFindingCategoryFilter } from './nested-enum-data-audit-finding-category-filter.input';

@InputType()
export class EnumDataAuditFindingCategoryFilter {

    @Field(() => DataAuditFindingCategory, {nullable:true})
    equals?: keyof typeof DataAuditFindingCategory;

    @Field(() => [DataAuditFindingCategory], {nullable:true})
    in?: Array<keyof typeof DataAuditFindingCategory>;

    @Field(() => [DataAuditFindingCategory], {nullable:true})
    notIn?: Array<keyof typeof DataAuditFindingCategory>;

    @Field(() => NestedEnumDataAuditFindingCategoryFilter, {nullable:true})
    not?: NestedEnumDataAuditFindingCategoryFilter;
}
