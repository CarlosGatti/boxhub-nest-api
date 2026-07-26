import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditRunWhereUniqueInput } from './data-audit-run-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditRunCreateWithoutProfilesInput } from './data-audit-run-create-without-profiles.input';

@InputType()
export class DataAuditRunCreateOrConnectWithoutProfilesInput {

    @Field(() => DataAuditRunWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditRunWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditRunWhereUniqueInput, 'id'>;

    @Field(() => DataAuditRunCreateWithoutProfilesInput, {nullable:false})
    @Type(() => DataAuditRunCreateWithoutProfilesInput)
    create!: DataAuditRunCreateWithoutProfilesInput;
}
