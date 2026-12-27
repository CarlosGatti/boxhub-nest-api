import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspAdministrativeAreaType } from '../prisma/csp-administrative-area-type.enum';
import { Int } from '@nestjs/graphql';
import { CspAdministrativeAreaCountAggregate } from './csp-administrative-area-count-aggregate.output';
import { CspAdministrativeAreaAvgAggregate } from './csp-administrative-area-avg-aggregate.output';
import { CspAdministrativeAreaSumAggregate } from './csp-administrative-area-sum-aggregate.output';
import { CspAdministrativeAreaMinAggregate } from './csp-administrative-area-min-aggregate.output';
import { CspAdministrativeAreaMaxAggregate } from './csp-administrative-area-max-aggregate.output';

@ObjectType()
export class CspAdministrativeAreaGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => CspAdministrativeAreaType, {nullable:false})
    areaType!: keyof typeof CspAdministrativeAreaType;

    @Field(() => Int, {nullable:false})
    sortOrder!: number;

    @Field(() => Boolean, {nullable:false})
    active!: boolean;

    @Field(() => CspAdministrativeAreaCountAggregate, {nullable:true})
    _count?: CspAdministrativeAreaCountAggregate;

    @Field(() => CspAdministrativeAreaAvgAggregate, {nullable:true})
    _avg?: CspAdministrativeAreaAvgAggregate;

    @Field(() => CspAdministrativeAreaSumAggregate, {nullable:true})
    _sum?: CspAdministrativeAreaSumAggregate;

    @Field(() => CspAdministrativeAreaMinAggregate, {nullable:true})
    _min?: CspAdministrativeAreaMinAggregate;

    @Field(() => CspAdministrativeAreaMaxAggregate, {nullable:true})
    _max?: CspAdministrativeAreaMaxAggregate;
}
