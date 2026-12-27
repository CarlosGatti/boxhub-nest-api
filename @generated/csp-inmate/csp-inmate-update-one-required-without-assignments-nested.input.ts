import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateCreateWithoutAssignmentsInput } from './csp-inmate-create-without-assignments.input';
import { Type } from 'class-transformer';
import { CspInmateCreateOrConnectWithoutAssignmentsInput } from './csp-inmate-create-or-connect-without-assignments.input';
import { CspInmateUpsertWithoutAssignmentsInput } from './csp-inmate-upsert-without-assignments.input';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';
import { CspInmateUpdateToOneWithWhereWithoutAssignmentsInput } from './csp-inmate-update-to-one-with-where-without-assignments.input';

@InputType()
export class CspInmateUpdateOneRequiredWithoutAssignmentsNestedInput {

    @Field(() => CspInmateCreateWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspInmateCreateWithoutAssignmentsInput)
    create?: CspInmateCreateWithoutAssignmentsInput;

    @Field(() => CspInmateCreateOrConnectWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspInmateCreateOrConnectWithoutAssignmentsInput)
    connectOrCreate?: CspInmateCreateOrConnectWithoutAssignmentsInput;

    @Field(() => CspInmateUpsertWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspInmateUpsertWithoutAssignmentsInput)
    upsert?: CspInmateUpsertWithoutAssignmentsInput;

    @Field(() => CspInmateWhereUniqueInput, {nullable:true})
    @Type(() => CspInmateWhereUniqueInput)
    connect?: Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>;

    @Field(() => CspInmateUpdateToOneWithWhereWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspInmateUpdateToOneWithWhereWithoutAssignmentsInput)
    update?: CspInmateUpdateToOneWithWhereWithoutAssignmentsInput;
}
