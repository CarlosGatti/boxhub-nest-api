import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateWithoutEventsInput } from './csp-porter-assignment-create-without-events.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateOrConnectWithoutEventsInput } from './csp-porter-assignment-create-or-connect-without-events.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';

@InputType()
export class CspPorterAssignmentCreateNestedOneWithoutEventsInput {

    @Field(() => CspPorterAssignmentCreateWithoutEventsInput, {nullable:true})
    @Type(() => CspPorterAssignmentCreateWithoutEventsInput)
    create?: CspPorterAssignmentCreateWithoutEventsInput;

    @Field(() => CspPorterAssignmentCreateOrConnectWithoutEventsInput, {nullable:true})
    @Type(() => CspPorterAssignmentCreateOrConnectWithoutEventsInput)
    connectOrCreate?: CspPorterAssignmentCreateOrConnectWithoutEventsInput;

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:true})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    connect?: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;
}
