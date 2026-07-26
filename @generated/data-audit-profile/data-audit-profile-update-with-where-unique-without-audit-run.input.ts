import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditProfileWhereUniqueInput } from './data-audit-profile-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditProfileUpdateWithoutAuditRunInput } from './data-audit-profile-update-without-audit-run.input';

@InputType()
export class DataAuditProfileUpdateWithWhereUniqueWithoutAuditRunInput {

    @Field(() => DataAuditProfileWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditProfileWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditProfileWhereUniqueInput, 'id'>;

    @Field(() => DataAuditProfileUpdateWithoutAuditRunInput, {nullable:false})
    @Type(() => DataAuditProfileUpdateWithoutAuditRunInput)
    data!: DataAuditProfileUpdateWithoutAuditRunInput;
}
