import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFieldClassification } from './data-audit-field-classification.enum';

@InputType()
export class EnumDataAuditFieldClassificationFieldUpdateOperationsInput {

    @Field(() => DataAuditFieldClassification, {nullable:true})
    set?: keyof typeof DataAuditFieldClassification;
}
