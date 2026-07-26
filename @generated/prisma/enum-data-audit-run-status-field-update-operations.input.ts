import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunStatus } from './data-audit-run-status.enum';

@InputType()
export class EnumDataAuditRunStatusFieldUpdateOperationsInput {

    @Field(() => DataAuditRunStatus, {nullable:true})
    set?: keyof typeof DataAuditRunStatus;
}
