import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingSeverity } from './data-audit-finding-severity.enum';

@InputType()
export class EnumDataAuditFindingSeverityFieldUpdateOperationsInput {

    @Field(() => DataAuditFindingSeverity, {nullable:true})
    set?: keyof typeof DataAuditFindingSeverity;
}
