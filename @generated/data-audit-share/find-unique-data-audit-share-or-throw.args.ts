import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditShareWhereUniqueInput } from './data-audit-share-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueDataAuditShareOrThrowArgs {

    @Field(() => DataAuditShareWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditShareWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditShareWhereUniqueInput, 'id' | 'token'>;
}
