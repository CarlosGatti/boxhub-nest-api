import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditRunCreateInput } from './data-audit-run-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDataAuditRunArgs {

    @Field(() => DataAuditRunCreateInput, {nullable:false})
    @Type(() => DataAuditRunCreateInput)
    data!: DataAuditRunCreateInput;
}
