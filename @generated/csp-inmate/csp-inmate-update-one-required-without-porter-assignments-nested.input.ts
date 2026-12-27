import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateCreateWithoutPorterAssignmentsInput } from './csp-inmate-create-without-porter-assignments.input';
import { Type } from 'class-transformer';
import { CspInmateCreateOrConnectWithoutPorterAssignmentsInput } from './csp-inmate-create-or-connect-without-porter-assignments.input';
import { CspInmateUpsertWithoutPorterAssignmentsInput } from './csp-inmate-upsert-without-porter-assignments.input';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';
import { CspInmateUpdateToOneWithWhereWithoutPorterAssignmentsInput } from './csp-inmate-update-to-one-with-where-without-porter-assignments.input';

@InputType()
export class CspInmateUpdateOneRequiredWithoutPorterAssignmentsNestedInput {

    @Field(() => CspInmateCreateWithoutPorterAssignmentsInput, {nullable:true})
    @Type(() => CspInmateCreateWithoutPorterAssignmentsInput)
    create?: CspInmateCreateWithoutPorterAssignmentsInput;

    @Field(() => CspInmateCreateOrConnectWithoutPorterAssignmentsInput, {nullable:true})
    @Type(() => CspInmateCreateOrConnectWithoutPorterAssignmentsInput)
    connectOrCreate?: CspInmateCreateOrConnectWithoutPorterAssignmentsInput;

    @Field(() => CspInmateUpsertWithoutPorterAssignmentsInput, {nullable:true})
    @Type(() => CspInmateUpsertWithoutPorterAssignmentsInput)
    upsert?: CspInmateUpsertWithoutPorterAssignmentsInput;

    @Field(() => CspInmateWhereUniqueInput, {nullable:true})
    @Type(() => CspInmateWhereUniqueInput)
    connect?: Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>;

    @Field(() => CspInmateUpdateToOneWithWhereWithoutPorterAssignmentsInput, {nullable:true})
    @Type(() => CspInmateUpdateToOneWithWhereWithoutPorterAssignmentsInput)
    update?: CspInmateUpdateToOneWithWhereWithoutPorterAssignmentsInput;
}
