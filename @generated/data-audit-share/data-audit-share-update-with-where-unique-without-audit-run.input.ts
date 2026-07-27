import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditShareWhereUniqueInput } from './data-audit-share-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditShareUpdateWithoutAuditRunInput } from './data-audit-share-update-without-audit-run.input';

@InputType()
export class DataAuditShareUpdateWithWhereUniqueWithoutAuditRunInput {

    @Field(() => DataAuditShareWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditShareWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditShareWhereUniqueInput, 'id' | 'token'>;

    @Field(() => DataAuditShareUpdateWithoutAuditRunInput, {nullable:false})
    @Type(() => DataAuditShareUpdateWithoutAuditRunInput)
    data!: DataAuditShareUpdateWithoutAuditRunInput;
}
