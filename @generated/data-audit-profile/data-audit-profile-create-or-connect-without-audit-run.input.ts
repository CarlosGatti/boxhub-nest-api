import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditProfileWhereUniqueInput } from './data-audit-profile-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditProfileCreateWithoutAuditRunInput } from './data-audit-profile-create-without-audit-run.input';

@InputType()
export class DataAuditProfileCreateOrConnectWithoutAuditRunInput {

    @Field(() => DataAuditProfileWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditProfileWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditProfileWhereUniqueInput, 'id'>;

    @Field(() => DataAuditProfileCreateWithoutAuditRunInput, {nullable:false})
    @Type(() => DataAuditProfileCreateWithoutAuditRunInput)
    create!: DataAuditProfileCreateWithoutAuditRunInput;
}
