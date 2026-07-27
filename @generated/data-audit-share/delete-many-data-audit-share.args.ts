import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditShareWhereInput } from './data-audit-share-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyDataAuditShareArgs {

    @Field(() => DataAuditShareWhereInput, {nullable:true})
    @Type(() => DataAuditShareWhereInput)
    where?: DataAuditShareWhereInput;
}
