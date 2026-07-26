import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunCreateWithoutProfilesInput } from './data-audit-run-create-without-profiles.input';
import { Type } from 'class-transformer';
import { DataAuditRunCreateOrConnectWithoutProfilesInput } from './data-audit-run-create-or-connect-without-profiles.input';
import { DataAuditRunUpsertWithoutProfilesInput } from './data-audit-run-upsert-without-profiles.input';
import { Prisma } from '@prisma/client';
import { DataAuditRunWhereUniqueInput } from './data-audit-run-where-unique.input';
import { DataAuditRunUpdateToOneWithWhereWithoutProfilesInput } from './data-audit-run-update-to-one-with-where-without-profiles.input';

@InputType()
export class DataAuditRunUpdateOneRequiredWithoutProfilesNestedInput {

    @Field(() => DataAuditRunCreateWithoutProfilesInput, {nullable:true})
    @Type(() => DataAuditRunCreateWithoutProfilesInput)
    create?: DataAuditRunCreateWithoutProfilesInput;

    @Field(() => DataAuditRunCreateOrConnectWithoutProfilesInput, {nullable:true})
    @Type(() => DataAuditRunCreateOrConnectWithoutProfilesInput)
    connectOrCreate?: DataAuditRunCreateOrConnectWithoutProfilesInput;

    @Field(() => DataAuditRunUpsertWithoutProfilesInput, {nullable:true})
    @Type(() => DataAuditRunUpsertWithoutProfilesInput)
    upsert?: DataAuditRunUpsertWithoutProfilesInput;

    @Field(() => DataAuditRunWhereUniqueInput, {nullable:true})
    @Type(() => DataAuditRunWhereUniqueInput)
    connect?: Prisma.AtLeast<DataAuditRunWhereUniqueInput, 'id'>;

    @Field(() => DataAuditRunUpdateToOneWithWhereWithoutProfilesInput, {nullable:true})
    @Type(() => DataAuditRunUpdateToOneWithWhereWithoutProfilesInput)
    update?: DataAuditRunUpdateToOneWithWhereWithoutProfilesInput;
}
