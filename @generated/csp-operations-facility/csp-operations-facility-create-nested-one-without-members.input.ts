import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutMembersInput } from './csp-operations-facility-create-without-members.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutMembersInput } from './csp-operations-facility-create-or-connect-without-members.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';

@InputType()
export class CspOperationsFacilityCreateNestedOneWithoutMembersInput {

    @Field(() => CspOperationsFacilityCreateWithoutMembersInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutMembersInput)
    create?: CspOperationsFacilityCreateWithoutMembersInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutMembersInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutMembersInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutMembersInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;
}
