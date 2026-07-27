import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditShareUpdateInput } from './data-audit-share-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DataAuditShareWhereUniqueInput } from './data-audit-share-where-unique.input';

@ArgsType()
export class UpdateOneDataAuditShareArgs {

    @Field(() => DataAuditShareUpdateInput, {nullable:false})
    @Type(() => DataAuditShareUpdateInput)
    data!: DataAuditShareUpdateInput;

    @Field(() => DataAuditShareWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditShareWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditShareWhereUniqueInput, 'id' | 'token'>;
}
