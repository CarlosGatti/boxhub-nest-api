import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditFindingCreateInput } from './data-audit-finding-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDataAuditFindingArgs {

    @Field(() => DataAuditFindingCreateInput, {nullable:false})
    @Type(() => DataAuditFindingCreateInput)
    data!: DataAuditFindingCreateInput;
}
