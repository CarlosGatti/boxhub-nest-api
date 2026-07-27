import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditShareCreateInput } from './data-audit-share-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDataAuditShareArgs {

    @Field(() => DataAuditShareCreateInput, {nullable:false})
    @Type(() => DataAuditShareCreateInput)
    data!: DataAuditShareCreateInput;
}
