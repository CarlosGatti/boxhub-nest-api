import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditProfileCreateInput } from './data-audit-profile-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDataAuditProfileArgs {

    @Field(() => DataAuditProfileCreateInput, {nullable:false})
    @Type(() => DataAuditProfileCreateInput)
    data!: DataAuditProfileCreateInput;
}
