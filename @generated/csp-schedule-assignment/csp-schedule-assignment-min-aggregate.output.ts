import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspAssignmentType } from '../prisma/csp-assignment-type.enum';

@ObjectType()
export class CspScheduleAssignmentMinAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    revisionId?: string;

    @Field(() => String, {nullable:true})
    employeeId?: string;

    @Field(() => Date, {nullable:true})
    operationalDate?: Date | string;

    @Field(() => Date, {nullable:true})
    startsAt?: Date | string;

    @Field(() => Date, {nullable:true})
    endsAt?: Date | string;

    @Field(() => String, {nullable:true})
    postId?: string;

    @Field(() => String, {nullable:true})
    shiftTemplateId?: string;

    @Field(() => CspAssignmentType, {nullable:true})
    assignmentType?: keyof typeof CspAssignmentType;

    @Field(() => String, {nullable:true})
    scheduleCode?: string;
}
