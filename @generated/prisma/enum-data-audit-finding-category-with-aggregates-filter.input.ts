import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingCategory } from './data-audit-finding-category.enum';
import { NestedEnumDataAuditFindingCategoryWithAggregatesFilter } from './nested-enum-data-audit-finding-category-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumDataAuditFindingCategoryFilter } from './nested-enum-data-audit-finding-category-filter.input';

@InputType()
export class EnumDataAuditFindingCategoryWithAggregatesFilter {

    @Field(() => DataAuditFindingCategory, {nullable:true})
    equals?: keyof typeof DataAuditFindingCategory;

    @Field(() => [DataAuditFindingCategory], {nullable:true})
    in?: Array<keyof typeof DataAuditFindingCategory>;

    @Field(() => [DataAuditFindingCategory], {nullable:true})
    notIn?: Array<keyof typeof DataAuditFindingCategory>;

    @Field(() => NestedEnumDataAuditFindingCategoryWithAggregatesFilter, {nullable:true})
    not?: NestedEnumDataAuditFindingCategoryWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumDataAuditFindingCategoryFilter, {nullable:true})
    _min?: NestedEnumDataAuditFindingCategoryFilter;

    @Field(() => NestedEnumDataAuditFindingCategoryFilter, {nullable:true})
    _max?: NestedEnumDataAuditFindingCategoryFilter;
}
