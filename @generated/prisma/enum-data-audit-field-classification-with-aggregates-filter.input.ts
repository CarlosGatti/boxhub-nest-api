import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFieldClassification } from './data-audit-field-classification.enum';
import { NestedEnumDataAuditFieldClassificationWithAggregatesFilter } from './nested-enum-data-audit-field-classification-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumDataAuditFieldClassificationFilter } from './nested-enum-data-audit-field-classification-filter.input';

@InputType()
export class EnumDataAuditFieldClassificationWithAggregatesFilter {

    @Field(() => DataAuditFieldClassification, {nullable:true})
    equals?: keyof typeof DataAuditFieldClassification;

    @Field(() => [DataAuditFieldClassification], {nullable:true})
    in?: Array<keyof typeof DataAuditFieldClassification>;

    @Field(() => [DataAuditFieldClassification], {nullable:true})
    notIn?: Array<keyof typeof DataAuditFieldClassification>;

    @Field(() => NestedEnumDataAuditFieldClassificationWithAggregatesFilter, {nullable:true})
    not?: NestedEnumDataAuditFieldClassificationWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumDataAuditFieldClassificationFilter, {nullable:true})
    _min?: NestedEnumDataAuditFieldClassificationFilter;

    @Field(() => NestedEnumDataAuditFieldClassificationFilter, {nullable:true})
    _max?: NestedEnumDataAuditFieldClassificationFilter;
}
