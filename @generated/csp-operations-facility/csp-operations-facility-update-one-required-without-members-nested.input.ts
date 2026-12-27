import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutMembersInput } from './csp-operations-facility-create-without-members.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutMembersInput } from './csp-operations-facility-create-or-connect-without-members.input';
import { CspOperationsFacilityUpsertWithoutMembersInput } from './csp-operations-facility-upsert-without-members.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { CspOperationsFacilityUpdateToOneWithWhereWithoutMembersInput } from './csp-operations-facility-update-to-one-with-where-without-members.input';

@InputType()
export class CspOperationsFacilityUpdateOneRequiredWithoutMembersNestedInput {

    @Field(() => CspOperationsFacilityCreateWithoutMembersInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutMembersInput)
    create?: CspOperationsFacilityCreateWithoutMembersInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutMembersInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutMembersInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutMembersInput;

    @Field(() => CspOperationsFacilityUpsertWithoutMembersInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpsertWithoutMembersInput)
    upsert?: CspOperationsFacilityUpsertWithoutMembersInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityUpdateToOneWithWhereWithoutMembersInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpdateToOneWithWhereWithoutMembersInput)
    update?: CspOperationsFacilityUpdateToOneWithWhereWithoutMembersInput;
}
