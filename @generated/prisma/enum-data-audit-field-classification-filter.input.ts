import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFieldClassification } from './data-audit-field-classification.enum';
import { NestedEnumDataAuditFieldClassificationFilter } from './nested-enum-data-audit-field-classification-filter.input';

@InputType()
export class EnumDataAuditFieldClassificationFilter {

    @Field(() => DataAuditFieldClassification, {nullable:true})
    equals?: keyof typeof DataAuditFieldClassification;

    @Field(() => [DataAuditFieldClassification], {nullable:true})
    in?: Array<keyof typeof DataAuditFieldClassification>;

    @Field(() => [DataAuditFieldClassification], {nullable:true})
    notIn?: Array<keyof typeof DataAuditFieldClassification>;

    @Field(() => NestedEnumDataAuditFieldClassificationFilter, {nullable:true})
    not?: NestedEnumDataAuditFieldClassificationFilter;
}
