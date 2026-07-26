import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingStatus } from './data-audit-finding-status.enum';

@InputType()
export class EnumDataAuditFindingStatusFieldUpdateOperationsInput {

    @Field(() => DataAuditFindingStatus, {nullable:true})
    set?: keyof typeof DataAuditFindingStatus;
}
