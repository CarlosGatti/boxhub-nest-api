import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFieldClassification } from './data-audit-field-classification.enum';

@InputType()
export class NestedEnumDataAuditFieldClassificationFilter {

    @Field(() => DataAuditFieldClassification, {nullable:true})
    equals?: keyof typeof DataAuditFieldClassification;

    @Field(() => [DataAuditFieldClassification], {nullable:true})
    in?: Array<keyof typeof DataAuditFieldClassification>;

    @Field(() => [DataAuditFieldClassification], {nullable:true})
    notIn?: Array<keyof typeof DataAuditFieldClassification>;

    @Field(() => NestedEnumDataAuditFieldClassificationFilter, {nullable:true})
    not?: NestedEnumDataAuditFieldClassificationFilter;
}
