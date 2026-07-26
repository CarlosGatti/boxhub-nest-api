import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingCategory } from './data-audit-finding-category.enum';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumDataAuditFindingCategoryFilter } from './nested-enum-data-audit-finding-category-filter.input';

@InputType()
export class NestedEnumDataAuditFindingCategoryWithAggregatesFilter {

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
